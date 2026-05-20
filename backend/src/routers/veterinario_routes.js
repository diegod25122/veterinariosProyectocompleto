import {Router} from 'express'
import { registro } from '../controllers/veterinario_controllers.js'
import {confirmEmail} from "../controllers/veterinario_controllers.js"
import {recuperarPassword} from "../controllers/veterinario_controllers.js"
import {crearNuevoPassword} from "../controllers/veterinario_controllers.js"
import {comprobarTokenPasword} from "../controllers/veterinario_controllers.js"
const router= Router()

//Rutas personalizadas

router.post("/registro", registro)

router.get("/confirm/:token", confirmEmail)

router.post("/recuperarpassword", recuperarPassword)
router.get("/recuperarpassword/:token", comprobarTokenPasword)
router.post("/crearnuevopassword", crearNuevoPassword)
export default router