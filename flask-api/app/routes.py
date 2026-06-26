from flask import Blueprint, jsonify, request, abort
from . import db
from .models import Task

bp = Blueprint("tasks", __name__)


@bp.get("/health")
def health():
    return jsonify({"status": "ok"})


@bp.get("/tasks")
def list_tasks():
    tasks = Task.query.order_by(Task.id).all()
    return jsonify([t.to_dict() for t in tasks])


@bp.post("/tasks")
def create_task():
    data = request.get_json(silent=True) or {}
    if not data.get("title"):
        abort(400, "title is required")
    task = Task(title=data["title"], done=data.get("done", False))
    db.session.add(task)
    db.session.commit()
    return jsonify(task.to_dict()), 201


@bp.get("/tasks/<int:task_id>")
def get_task(task_id):
    task = db.session.get(Task, task_id)
    if not task:
        abort(404, "Task not found")
    return jsonify(task.to_dict())


@bp.put("/tasks/<int:task_id>")
def update_task(task_id):
    task = db.session.get(Task, task_id)
    if not task:
        abort(404, "Task not found")
    data = request.get_json(silent=True) or {}
    if "title" in data:
        task.title = data["title"]
    if "done" in data:
        task.done = data["done"]
    db.session.commit()
    return jsonify(task.to_dict())


@bp.delete("/tasks/<int:task_id>")
def delete_task(task_id):
    task = db.session.get(Task, task_id)
    if not task:
        abort(404, "Task not found")
    db.session.delete(task)
    db.session.commit()
    return "", 204
