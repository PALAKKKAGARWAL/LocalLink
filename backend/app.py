# import os
# from werkzeug.utils import secure_filename

# from flask import Flask, request, jsonify
# from flask_sqlalchemy import SQLAlchemy
# from flask_bcrypt import Bcrypt
# from flask_cors import CORS

# app = Flask(__name__)

# CORS(app)

# # Database configuration
# app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///locallink.db'

# # Initialize database and bcrypt
# db = SQLAlchemy(app)
# bcrypt = Bcrypt(app)

# # ---------------- USER MODEL ----------------

# class User(db.Model):

#     id = db.Column(db.Integer, primary_key=True)

#     name = db.Column(db.String(100))

#     email = db.Column(db.String(100), unique=True)

#     password = db.Column(db.String(200))

#     district = db.Column(db.String(100))

#     role = db.Column(db.String(50))


# # ---------------- JOB MODEL ----------------

# class Job(db.Model):

#     id = db.Column(db.Integer, primary_key=True)

#     title = db.Column(db.String(100))

#     company = db.Column(db.String(100))

#     location = db.Column(db.String(100))

#     skills = db.Column(db.String(200))

#     local_only = db.Column(db.Boolean)


# # ---------------- APPLICATION MODEL ----------------

# class Application(db.Model):

#     id = db.Column(db.Integer, primary_key=True)

#     user_id = db.Column(db.Integer)

#     job_id = db.Column(db.Integer)

#     about_me = db.Column(db.Text)

#     why_join = db.Column(db.Text)

#     resume = db.Column(db.String(200))

#     status = db.Column(
#         db.String(50),
#         default="Pending"
#     )


# # ---------------- HOME ROUTE ----------------

# @app.route('/')
# def home():

#     return "LocalLink Backend Running Successfully"


# # ---------------- REGISTER ROUTE ----------------

# @app.route('/register', methods=['POST'])
# def register():

#     data = request.json

#     existing_user = User.query.filter_by(
#         email=data['email']
#     ).first()

#     if existing_user:

#         return jsonify({
#             "message": "Email already exists"
#         }), 400

#     hashed_password = bcrypt.generate_password_hash(
#         data['password']
#     ).decode('utf-8')

#     user = User(
#         name=data['name'],
#         email=data['email'],
#         password=hashed_password,
#         district=data['district'],
#         role=data['role']
#     )

#     db.session.add(user)

#     db.session.commit()

#     return jsonify({
#         "message": "User registered successfully"
#     })


# # ---------------- LOGIN ROUTE ----------------

# @app.route('/login', methods=['POST'])
# def login():

#     data = request.json

#     user = User.query.filter_by(
#         email=data['email']
#     ).first()

#     if user and bcrypt.check_password_hash(
#         user.password,
#         data['password']
#     ):

#         return jsonify({

#             "message": "Login successful",

#             "role": user.role,

#             "user": {
#                 "name": user.name,
#                 "email": user.email,
#                 "district": user.district,
#                 "role": user.role
#             }

#         })

#     return jsonify({
#         "message": "Invalid email or password"
#     }), 401


# # ---------------- POST JOB ROUTE ----------------

# @app.route('/post-job', methods=['POST'])
# def post_job():

#     data = request.json

#     job = Job(
#         title=data['title'],
#         company=data['company'],
#         location=data['location'],
#         skills=data['skills'],
#         local_only=data['local_only']
#     )

#     db.session.add(job)

#     db.session.commit()

#     return jsonify({
#         "message": "Job posted successfully"
#     })


# # ---------------- GET JOBS ROUTE ----------------

# @app.route('/jobs', methods=['GET'])
# def get_jobs():

#     jobs = Job.query.all()

#     jobs_list = []

#     for job in jobs:

#         jobs_list.append({

#             "id": job.id,

#             "title": job.title,

#             "company": job.company,

#             "location": job.location,

#             "skills": job.skills,

#             "local_only": job.local_only

#         })

#     return jsonify(jobs_list)


# # ---------------- APPLY JOB ROUTE ----------------

# @app.route('/apply-job', methods=['POST'])
# def apply_job():

#     try:

#         about_me = request.form.get('about_me')

#         why_join = request.form.get('why_join')

#         user_id = request.form.get('user_id')

#         job_id = request.form.get('job_id')

#         resume = request.files.get('resume')

#         if not resume:

#             return jsonify({
#                 "message": "Please upload a resume"
#             }), 400

#         filename = secure_filename(
#             resume.filename
#         )

#         upload_path = os.path.join(
#             "uploads",
#             filename
#         )

#         resume.save(upload_path)

#         application = Application(

#             user_id=user_id,

#             job_id=job_id,

#             about_me=about_me,

#             why_join=why_join,

#             resume=filename

#         )

#         db.session.add(application)

#         db.session.commit()

#         return jsonify({
#             "message": "Application submitted successfully"
#         })

#     except Exception as e:

#         return jsonify({
#             "message": str(e)
#         }), 500
# # ---------------- VIEW APPLICATIONS ROUTE ----------------

# @app.route('/applications', methods=['GET'])
# def get_applications():

#     applications = Application.query.all()

#     applications_list = []

#     for application in applications:

#         user = User.query.get(
#             application.user_id
#         )

#         job = Job.query.get(
#             application.job_id
#         )

#         applications_list.append({

#             "application_id": application.id,

#             "applicant_name": user.name,

#             "email": user.email,

#             "job_title": job.title,

#             "company": job.company,

#             "about_me": application.about_me,

#             "why_join": application.why_join,

#             "resume": application.resume,

#             "status": application.status

#         })

#     return jsonify(applications_list)


# # ---------------- CREATE DATABASE ----------------

# with app.app_context():

#     db.create_all()


# # ---------------- RUN SERVER ----------------

# if __name__ == '__main__':

#     app.run(debug=True)
import os

from werkzeug.utils import secure_filename

from flask import (
    Flask,
    request,
    jsonify,
    send_from_directory
)

from flask_sqlalchemy import SQLAlchemy

from flask_bcrypt import Bcrypt

from flask_cors import CORS


app = Flask(__name__)

CORS(app)

# ---------------- DATABASE CONFIG ----------------

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///locallink.db'

db = SQLAlchemy(app)

bcrypt = Bcrypt(app)


# ---------------- USER MODEL ----------------

class User(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    name = db.Column(
        db.String(100)
    )

    email = db.Column(
        db.String(100),
        unique=True
    )

    password = db.Column(
        db.String(200)
    )

    district = db.Column(
        db.String(100)
    )

    role = db.Column(
        db.String(50)
    )


# ---------------- JOB MODEL ----------------

class Job(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    title = db.Column(
        db.String(100)
    )

    company = db.Column(
        db.String(100)
    )

    location = db.Column(
        db.String(100)
    )

    skills = db.Column(
        db.String(200)
    )

    local_only = db.Column(
        db.Boolean
    )


# ---------------- APPLICATION MODEL ----------------

class Application(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    user_id = db.Column(
        db.Integer
    )

    job_id = db.Column(
        db.Integer
    )

    about_me = db.Column(
        db.Text
    )

    why_join = db.Column(
        db.Text
    )

    resume = db.Column(
        db.String(200)
    )

    status = db.Column(
        db.String(50),
        default="Pending"
    )


# ---------------- HOME ROUTE ----------------

@app.route('/')
def home():

    return "LocalLink Backend Running Successfully"


# ---------------- REGISTER ROUTE ----------------

@app.route('/register', methods=['POST'])
def register():

    data = request.json

    existing_user = User.query.filter_by(
        email=data['email']
    ).first()

    if existing_user:

        return jsonify({
            "message": "Email already exists"
        }), 400

    hashed_password = bcrypt.generate_password_hash(
        data['password']
    ).decode('utf-8')

    user = User(
        name=data['name'],
        email=data['email'],
        password=hashed_password,
        district=data['district'],
        role=data['role']
    )

    db.session.add(user)

    db.session.commit()

    return jsonify({
        "message": "User registered successfully"
    })


# ---------------- LOGIN ROUTE ----------------

@app.route('/login', methods=['POST'])
def login():

    data = request.json

    user = User.query.filter_by(
        email=data['email']
    ).first()

    if user and bcrypt.check_password_hash(
        user.password,
        data['password']
    ):

        return jsonify({

            "message": "Login successful",

            "role": user.role,

            "user": {

                "name": user.name,

                "email": user.email,

                "district": user.district,

                "role": user.role

            }

        })

    return jsonify({
        "message": "Invalid email or password"
    }), 401


# ---------------- POST JOB ROUTE ----------------

@app.route('/post-job', methods=['POST'])
def post_job():

    data = request.json

    job = Job(

        title=data['title'],

        company=data['company'],

        location=data['location'],

        skills=data['skills'],

        local_only=data['local_only']

    )

    db.session.add(job)

    db.session.commit()

    return jsonify({
        "message": "Job posted successfully"
    })


# ---------------- GET JOBS ROUTE ----------------

@app.route('/jobs', methods=['GET'])
def get_jobs():

    jobs = Job.query.all()

    jobs_list = []

    for job in jobs:

        jobs_list.append({

            "id": job.id,

            "title": job.title,

            "company": job.company,

            "location": job.location,

            "skills": job.skills,

            "local_only": job.local_only

        })

    return jsonify(jobs_list)


# ---------------- APPLY JOB ROUTE ----------------

@app.route('/apply-job', methods=['POST'])
def apply_job():

    try:

        about_me = request.form.get(
            'about_me'
        )

        why_join = request.form.get(
            'why_join'
        )

        user_id = request.form.get(
            'user_id'
        )

        job_id = request.form.get(
            'job_id'
        )

        resume = request.files.get(
            'resume'
        )

        if not resume:

            return jsonify({
                "message": "Please upload a resume"
            }), 400

        filename = secure_filename(
            resume.filename
        )

        upload_path = os.path.join(
            "uploads",
            filename
        )

        resume.save(upload_path)

        application = Application(

            user_id=user_id,

            job_id=job_id,

            about_me=about_me,

            why_join=why_join,

            resume=filename

        )

        db.session.add(application)

        db.session.commit()

        return jsonify({
            "message": "Application submitted successfully"
        })

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500

@app.route('/delete-job/<int:id>', methods=['DELETE'])
def delete_job(id):

    job = Job.query.get(id)

    if not job:

        return jsonify({
            "message": "Job not found"
        }), 404

    db.session.delete(job)

    db.session.commit()

    return jsonify({
        "message": "Job deleted successfully"
    })

# ---------------- VIEW APPLICATIONS ROUTE ----------------

@app.route('/applications', methods=['GET'])
def get_applications():

    applications = Application.query.all()

    applications_list = []

    for application in applications:

        user = User.query.get(
            application.user_id
        )

        job = Job.query.get(
            application.job_id
        )
        if not user or not job:
           continue

        applications_list.append({

            "application_id": application.id,

            "applicant_name": user.name,

            "email": user.email,

            "job_title": job.title,

            "company": job.company,

            "about_me": application.about_me,

            "why_join": application.why_join,

            "resume": application.resume,

            "status": application.status

        })

    return jsonify(applications_list)


# ---------------- RESUME VIEW ROUTE ----------------

@app.route('/uploads/<filename>')
def uploaded_file(filename):

    return send_from_directory(
        'uploads',
        filename
    )


# ---------------- CREATE DATABASE ----------------

with app.app_context():

    db.create_all()


# ---------------- RUN SERVER ----------------

if __name__ == '__main__':

    app.run(debug=True)