# Experiment 09: Developing a REST API Using Express and MongoDB

## Aim
Create a REST API with POST, GET, PUT, and DELETE endpoints for student records connected to MongoDB.

## Steps to Run
1. Copy \.env.example\ to \.env\ and set \MONGODB_URI\.
2. Run \
pm install\ and \
ode server.js\.

## API Endpoints
- \POST /students\
- \GET /students\
- \PUT /students/:id\
- \DELETE /students/:id\
"@ | Out-File -FilePath "README.md" -Encoding utf8

git add README.md
git commit -m "docs(exp09): add README and .env.example for REST API"
cd ..

cd Experiment-10-Git-GitHub

@"
# Experiment 10: Version Control and GitHub Submission

## Aim
Push the MongoDB and Express project to GitHub with a clean folder structure, proper README.md, and .gitignore excluding node_modules and .env.

## Git Commands Used
\\\ash
git init
git add .
git commit -m "Initial student REST API"
git remote add origin https://github.com/ARPAN111-111/FSD-Workshop-I-Experiments.git
git push -u origin main
\\\

## Result
Successfully pushed the repository to GitHub with zero exposed secrets.

