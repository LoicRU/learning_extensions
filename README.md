# 🔧 Extensions — Firefox Mini Projects

![status](https://img.shields.io/badge/status-learning-blue)
![javascript](https://img.shields.io/badge/code-JavaScript-yellow)

This repository contains several **Firefox mini extensions** created as a way to learn how to build web extensions.
Each extension is independent and demonstrates a specific concept or feature.

---

## 🧩 Included Extensions

### 1. 🖱️ Click Counter

A small extension that counts how many times you click and displays the total in the interface.

### 2. 📚 Wikipedia Search

Allows you to select a word on any webpage and instantly search it on Wikipedia.

### 3. 🔤 Letter Analyzer

Analyzes a webpage and calculates:

* the total number of letters
* the percentage frequency of each letter

### 4. ⏱️ Time Tracker

A simple tracker that measures how long the user spends on each visited website.

### 5. 🔒 Secure password generator

A simple secure password generator.

### 6. 🗒️ Quick Note-Taking  

An extension that allows you to quickly jot down notes and save them for later.  

### 7. 🔄️ Word replacement  
 
A fun extension to replace certain words with others.  

---

## 🛠️ Technologies Used

* **JavaScript**
* **HTML**
* **JSON** (extension manifests)

---

## 🚀 Installation (Firefox)

These extensions are not yet published on the Mozilla Add-ons store, so they must be loaded manually:

1. Open Firefox.
2. Go to:
   `about:debugging#/runtime/this-firefox`
3. Click **“Load Temporary Add-on”**.
4. Select the `manifest.json` file of the extension you want to load.

⚠️ Note: these extensions will be removed when the browser is restarted (normal behavior for temporary add-ons).
