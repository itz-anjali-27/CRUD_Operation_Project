import Router from 'express';
import {create,getAll,getOne,update,deleteUser} from '../controllers/userController.js';


const router = Router();
 router.post('/create', create);
 router.get('/getAll', getAll);
 router.get('/getOne/:id', getOne);
 router.put('/update/:id', update);
 router.delete('/delete/:id', deleteUser);

export default router;