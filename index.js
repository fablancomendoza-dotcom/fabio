const express = require("express");
const router = express.Router();

// controllers

const studentsController= require("../controllers/students.controller");
const authController= require("../ controllers/auth.controller");

// middleware

const {requireApikey} = require("../middlewares/apiked.middleware");
const terms = require("../controllers/terms.controller");

// ruta publica de prueba

router.get("/health", (req, res) => {
    res.json({
        ok: true,
        data: {
            status: "ok"
        }

        
    });
});

// ruta publica para login
router.post("/auth/login" , authController.login);
router.post("/terms", terms.getTerms);

// rutas protegida para logout
router.post("/auth/logout", requireApikey, authController.logout);

// rutas protegidas de estudiantes

router.get ("/students", requireApikey, studentsController.list);
router.post ("/students", requireApikey, studentsController.create);
router.get ("/students/:id", requireApikey, studentsController.getByid);
router.patch ("/students/:id", requireApikey, studentsController.update);
router.delete ("/students/:id", requireApikey, studentsController.remove);

module.exports = router;