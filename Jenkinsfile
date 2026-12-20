pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Downloading Taskflow source code'
            }
        }
        stage('Docker Build') {
            steps {
                sh 'docker build -t taskflow:v1 .'
            }
        }
    }
}
