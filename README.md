# PetYosa Backend (Express + MongoDB)

Implements:
- `POST /pets` → Save a new pet (name, age, species, vaccinations[])
- `GET /pets/:id` → Fetch pet by ID
- `GET /pets/due-vaccination/:vaccineName` → List pets that **do not** have the given vaccine

## Quick Start (Local)

1. Copy `.env.example` to `.env` and fill `MONGODB_URI`.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Run:
   ```bash
   npm start
   ```
4. Health check:
   ```
   GET http://localhost:8080/healthz
   ```

### Example Requests

Create pet:
```bash
curl -X POST http://localhost:8080/pets \
  -H "Content-Type: application/json" \
  -d '{ "name":"Milo", "age":2, "species":"dog", "vaccinations":["rabies","parvo"] }'
```

Get by id:
```bash
curl http://localhost:8080/pets/<id>
```

Pets due for a vaccine (e.g., rabies):
```bash
curl http://localhost:8080/pets/due-vaccination/rabies
```

## Deploy to Google Cloud Run

### 1) Build and push the image
```bash
gcloud auth login
gcloud config set project <PROJECT_ID>
gcloud builds submit --tag gcr.io/<PROJECT_ID>/petyosa-api
```

### 2) Deploy to Cloud Run
```bash
gcloud run deploy petyosa-api \
  --image gcr.io/<PROJECT_ID>/petyosa-api \
  --region <REGION> \
  --allow-unauthenticated \
  --set-env-vars MONGODB_URI="mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority" \
  --port 8080
```

> Tip: Prefer MongoDB Atlas (GCP-backed) for a managed cluster. Allow access from all IPs or the Cloud Run egress range/VPC as needed.

### 3) Verify
```
GET https://<cloud-run-url>/healthz
```

## Notes
- Mongoose schema validates inputs and normalizes *vaccinations* to lowercase.
- `due-vaccination` query includes pets with empty/missing vaccination arrays.
- Production Docker image installs only production deps for a small footprint.
