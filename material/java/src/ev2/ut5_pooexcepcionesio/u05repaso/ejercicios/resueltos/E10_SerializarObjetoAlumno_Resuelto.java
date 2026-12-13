package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase Alumno (nombre y edad) que implemente Serializable. Lee los datos por
 * teclado, guarda el objeto en un fichero temporal con ObjectOutputStream, recuperalo con
 * ObjectInputStream y muestra la copia leida. Borra el fichero al final.
 *
 * SOLUCIÓN:Serializable marca la clase como guardable. writeObject escribe el objeto y
 * readObject lo reconstruye (hay que castear a Alumno). Se captura tambien
 * ClassNotFoundException y el temporal se borra en finally.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_SerializarObjetoAlumno_Resuelto {
    static class Alumno implements Serializable {
        private static final long serialVersionUID = 1L;
        private final String nombre;
        private final int edad;

        public Alumno(String nombre, int edad) {
            this.nombre = nombre;
            this.edad = edad;
        }

        @Override
        public String toString() {
            return nombre + " (" + edad + " anios)";
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        File fichero;
        teclado = new Scanner(System.in);
        fichero = null;
        Alumno original, copia;
        String nombre;
        int edad;

        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Edad: ");
        edad = Integer.parseInt(teclado.nextLine());
        original = new Alumno(nombre, edad);

        try {
            fichero = File.createTempFile("alumno_u05", ".dat");

            try (ObjectOutputStream salida = new ObjectOutputStream(new FileOutputStream(fichero))) {
                salida.writeObject(original);
            }
            try (ObjectInputStream entrada = new ObjectInputStream(new FileInputStream(fichero))) {
                copia = (Alumno) entrada.readObject();
                System.out.println("Alumno recuperado: " + copia);
            }
        } catch (IOException | ClassNotFoundException error) {
            System.out.println("Error al guardar o leer el objeto: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }
    }
}
