import Course from "../models/Course.js";

export const getCourses = async (req, res) => {
  try {
    const filter = {};
    if (req.query.medium) filter.medium = req.query.medium;
    if (req.query.level) filter.level = req.query.level;
    if (req.query.featured) filter.featured = true;

    const courses = await Course.find(filter);
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
