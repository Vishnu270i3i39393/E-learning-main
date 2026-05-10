import express from "express";
import {
  getAllCourses,
  getSingleCourse,
  fetchLectures,
  fetchLecture,
  getMyCourses,
  checkout,
  paymentVerification,
  buyPremiumCourse,
  premiumPaymentVerification,
  getPremiumCourses,
  premiumExploreCheckout,
  premiumExploreVerification,
} from "../controllers/course.js";
import { isAuth } from "../middlewares/isAuth.js";

const router = express.Router();

router.get("/course/all", getAllCourses);
router.get("/course/:id", getSingleCourse);
router.get("/lectures/:id", isAuth, fetchLectures);
router.get("/lecture/:id", isAuth, fetchLecture);
router.get("/mycourse", isAuth, getMyCourses);
router.get("/premium", getPremiumCourses);
router.post("/course/checkout/:id", isAuth, checkout);
router.post("/verification/:id", isAuth, paymentVerification);
router.post("/premium/checkout/:id", isAuth, buyPremiumCourse);
router.post("/premium/verification/:id", isAuth, premiumPaymentVerification);
router.post("/premium/external-checkout", premiumExploreCheckout);
router.post("/premium/external-verification", premiumExploreVerification);

export default router;
