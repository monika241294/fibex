# TFiber-X Technical Assessment

## Setup

```bash
# 1. Start database
docker-compose up -d

# 2. Start backend
cd backend-python
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn src.main:app --reload --port 8001

# 3. Start frontend (new terminal)
cd frontend
npm install
npm run dev
```

Visit http://localhost:3030

---

## Your Task

Implement the **Plans API** in `backend-python/src/routes/plans.py`.

The Admin interface needs to:
1. List all active plans
2. View a single plan
3. Create a new plan
4. Update an existing plan
5. Delete a plan

Look at the existing codebase to understand the patterns and data model.

---

## Bonus (if time permits) - not in priority order

- Ability to run the whole stack with docker
- Improve the UI. Make it look nice and professional; client facing
- Publish Kafka events on plan creation; extra bonus if you use the TMForum standards
- Consume Kafka events
- Add tests
- Any other improvements you think are valuable

---

## Troubleshooting

```bash
# Reset everything
docker-compose down -v
docker-compose up -d
```
