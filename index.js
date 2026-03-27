import { Console, error } from "console";
import express from 'express';
import fs from 'fs';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());
// leer la data del archivo
const readData = () => {
    try {
        const data = fs.readFileSync('./db.json');
        return JSON.parse(data);
    } catch (error) {
        console.log(error);
        return [];
    }
};

// escribir la data en el archivo
const writeData = (data) => {
    try {
        fs.writeFileSync('./db.json', JSON.stringify(data));
    } catch {
        error;
        console.log(error);
    }
};

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get("/books", (req, res) => {
    const data = readData();
    res.json(data);
})

// define una ruta GET para obtener un libro por su id
app.get("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const book = data.find((book) => book.id === id);

    res.json(book);
})

// define una ruta POST para crear un libro
app.post("/books", (req, res) => {
    const data = readData();
    // Extrae el cuerpo de la solicitud (datos del nuevo libro)
    const body = req.body;

    const newBook = {
        id: data.length + 1,  // agrega un id al nuevo libro basadoe en la cantidad de libros existentes
        ...body, // copia todas las propiedades enviadas en el cuerpo de la solicitud
    }

    data.push(newBook);

    writeData(data);

    res.json(newBook);
})

// define una ruta PUT para actualizar un libro por su id
app.put('/books/:id', (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const body = req.body;

    const index = data.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Libro no encontrado' });
    }

    // actualizar libro
    data[index] = {
        ...data[index],
        ...body
    };

    writeData(data);

    res.json(data[index]);
});

// define una ruta DELETE para eliminar un libro por su id
app.delete('/books/:id', (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const boxIndex = data.findIndex(book => book.id === id);

    if (boxIndex === -1) {
        return res.status(404).json({ message: 'Libro no encontrado' });
    }

    data.splice(boxIndex, 1);

    writeData(data);

    res.json({ message: 'Libro eliminado' });
})

// iniciar el servidor
app.listen(3000, () => {
    console.log('Server started on port 3000');
});