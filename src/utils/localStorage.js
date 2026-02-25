// src/utils/localStorage.js

// -------- Feedback ----------
export const getFeedback = () =>
  JSON.parse(localStorage.getItem("feedback")) || [];

export const saveFeedback = (data) =>
  localStorage.setItem("feedback", JSON.stringify(data));

// -------- Students ----------
export const getStudents = () =>
  JSON.parse(localStorage.getItem("students")) || [];

export const saveStudents = (data) =>
  localStorage.setItem("students", JSON.stringify(data));

// -------- Admin ----------
export const getAdmin = () =>
  JSON.parse(localStorage.getItem("admin"));

export const saveAdmin = (data) =>
  localStorage.setItem("admin", JSON.stringify(data));