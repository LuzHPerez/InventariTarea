const inventarios = [
    { id: 1, nombre: 'Mesas' },
    { id: 2, nombre: 'Sillas' },
    { id: 3, nombre: 'Puertas' }
];
const index = (req, res) => {
    res.render('inventario/index',{ inventarios });
}

const show = (req, res) => {
    const {id} = req.params;
    const inventario = inventarios.find(inventarios => inventarios.id === parseInt(id));
    if (!inventario){
        res.status(404).send('Objeto no encontrado');
    } else {
        res.render('inventario/show', { inventario });
    }
}
const create = (req, res) => {
    res.render('inventario/create');
}
const store =(req,res) => {
    const{ nombre } = req.body;
    const nuevoInventario = {
        id: inventarios.length + 1,
        nombre
    };
    inventarios.push(nuevoInventario);
    res.redirect('/inventario');
}
module.exports = {
    index,
    show,
    create,
    store
}