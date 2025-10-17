"use client";

import { useState, useEffect } from "react";

export function useResume() {
  const [resumeData, setResumeData] = useState({
    user_name: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: [],
    experience: [],
    education: [],
    projects: [],
    template: "modern",
  });
  const [savedData, setSavedData] = useState(null);

  useEffect(() => {
    loadResumeData();
  }, []);

  const loadResumeData = async () => {
    try {
      const response = await fetch("/api/resume");
      if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
          setResumeData(data[0]);
          setSavedData(data[0]);
        }
      }
    } catch (error) {
      console.error("Error loading resume data:", error);
    }
  };

  const saveResumeData = async () => {
    try {
      const response = await fetch("/api/resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resumeData),
      });

      if (response.ok) {
        const saved = await response.json();
        setSavedData(saved);
      }
    } catch (error) {
      console.error("Error saving resume data:", error);
    }
  };

  const updateResumeData = (field, value) => {
    setResumeData((prev) => ({ ...prev, [field]: value }));
  };

  const addArrayItem = (field, item) => {
    setResumeData((prev) => ({
      ...prev,
      [field]: [...prev[field], item],
    }));
  };

  const updateArrayItem = (field, index, updatedItem) => {
    setResumeData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? updatedItem : item)),
    }));
  };

  const removeArrayItem = (field, index) => {
    setResumeData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  return {
    resumeData,
    savedData,
    saveResumeData,
    updateResumeData,
    addArrayItem,
    updateArrayItem,
    removeArrayItem,
  };
}
