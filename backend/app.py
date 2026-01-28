from flask import Flask, request, jsonify
from flask_cors import CORS
from bson import ObjectId
from datetime import datetime
from db import habits_col, logs_col

app = Flask(__name__)
CORS(app)

# -------------------------
# UTILS
# -------------------------
def serialize(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

# -------------------------
# HABITS
# -------------------------

@app.route("/api/habits", methods=["GET"])
def get_habits():
    habits = list(habits_col.find())
    return jsonify([serialize(h) for h in habits])

@app.route("/api/habits", methods=["POST"])
def add_habit():
    data = request.json

    habit = {
        "name": data.get("name"),
        "createdAt": datetime.utcnow()
    }

    result = habits_col.insert_one(habit)

    return jsonify({
        "id": str(result.inserted_id),
        "name": habit["name"]
    }), 201


@app.route("/api/habits/<habit_id>", methods=["DELETE"])
def delete_habit(habit_id):
    habits_col.delete_one({"_id": ObjectId(habit_id)})
    logs_col.delete_many({"habitId": habit_id})
    return jsonify({"message": "Habit deleted"})

# -------------------------
# LOGS (TOGGLE)
# -------------------------

@app.route("/api/logs", methods=["POST"])
def toggle_log():
    data = request.json
    habit_id = data.get("habitId")
    date = data.get("date")  # YYYY-MM-DD

    existing = logs_col.find_one({
        "habitId": habit_id,
        "date": date
    })

    if existing:
        logs_col.delete_one({"_id": existing["_id"]})
        return jsonify({"completed": False})
    else:
        logs_col.insert_one({
            "habitId": habit_id,
            "date": date
        })
        return jsonify({"completed": True})

@app.route("/api/logs/<habit_id>", methods=["GET"])
def get_logs(habit_id):
    logs = list(logs_col.find({"habitId": habit_id}))
    return jsonify([{"date": l["date"]} for l in logs])

# -------------------------
# DASHBOARD
# -------------------------

@app.route("/api/dashboard", methods=["GET"])
def dashboard():
    habits = list(habits_col.find())
    logs = list(logs_col.find())

    today = datetime.utcnow().strftime("%Y-%m-%d")
    today_done = len([l for l in logs if l["date"] == today])
    total_habits = len(habits)

    consistency = 0
    if total_habits > 0:
        consistency = round((len(logs) / (total_habits * 30)) * 100, 2)

    return jsonify({
        "totalHabits": total_habits,
        "todayDone": today_done,
        "consistency": consistency
    })

# -------------------------
# ANALYTICS (WEEKLY)
# -------------------------

@app.route("/api/analytics/weekly", methods=["GET"])
def weekly_analytics():
    today = datetime.utcnow()
    data = []

    for i in range(6, -1, -1):
        day = (today.replace(hour=0, minute=0, second=0, microsecond=0))
        day_str = day.strftime("%Y-%m-%d")
        count = logs_col.count_documents({"date": day_str})
        data.append({
            "date": day_str,
            "count": count
        })

    return jsonify(data)

# -------------------------
# RUN SERVER
# -------------------------

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

