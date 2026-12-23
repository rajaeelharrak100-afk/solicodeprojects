<?php
require_once 'functions.php';
// 1. Informations personnelles
$name = "Rajae";
$email = "your-email@example.com";

// 2. Liste des compétences
$skills = [
    [
        "name" => "HTML",
        "description" => "Creating the structure of web pages."
    ],
    [
        "name" => "CSS",
        "description" => "Adding colors, styles and layouts."
    ],
    [
        "name" => "JavaScript",
        "description" => "Learning how to make websites interactive."
    ],
    [
        "name" => "Git & GitHub",
        "description" => "Managing and saving my projects."
    ]
];

// 3. Liste des projets
$projects = getProjects();

require 'index-template.php';


?>