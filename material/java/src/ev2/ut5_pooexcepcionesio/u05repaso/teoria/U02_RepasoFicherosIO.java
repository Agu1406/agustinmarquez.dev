package ev2.ut5_pooexcepcionesio.u05repaso.teoria;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

/**
 * Teoria: repaso de ficheros de texto y objetos de la UT5.
 *
 * Objetivo: practicar el ciclo completo de persistencia (escribir, leer y borrar)
 * con ficheros de texto y con objetos serializados, sin dejar archivos en el proyecto.
 *
 * Resumen:
 *   - {@code File.createTempFile} crea un fichero temporal en la carpeta del sistema.
 *   - {@code BufferedWriter} + {@code FileWriter} escriben texto; {@code newLine()} salta de linea.
 *   - {@code BufferedReader} + {@code FileReader} leen texto; {@code readLine()} devuelve null al final.
 *   - {@code try-with-resources} cierra los flujos automaticamente.
 *   - {@code Serializable} + {@code ObjectOutputStream} / {@code ObjectInputStream} guardan objetos.
 *   - Captura {@code IOException}; {@code FileNotFoundException} es una subclase mas especifica.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 * Antes: {@link U01_RepasoPooYExcepciones}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_RepasoFicherosIO {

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

    private static void demoFicheroTexto(Scanner teclado) {
        File fichero = null;
        String linea;
        int contador;
        int lineasLeidas = 0;

        System.out.println("--- Fichero de texto: escribir y leer ---");
        try {
            fichero = File.createTempFile("repaso_teoria", ".txt");

            try (BufferedWriter escritor = new BufferedWriter(new FileWriter(fichero))) {
                for (contador = 1; contador <= 2; contador++) {
                    System.out.print("Linea " + contador + ": ");
                    linea = teclado.nextLine();
                    escritor.write(linea);
                    escritor.newLine();
                }
            }

            try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
                linea = lector.readLine();
                while (linea != null) {
                    lineasLeidas++;
                    System.out.println(lineasLeidas + ": " + linea);
                    linea = lector.readLine();
                }
            }
        } catch (IOException error) {
            System.out.println("Error de entrada/salida: " + error.getMessage());
        } finally {
            if (fichero != null) {
                System.out.println("Borrado: " + fichero.delete());
            }
        }
    }

    private static void demoSerializacion() {
        File fichero = null;
        Alumno original = new Alumno("Pablo", 19);
        Alumno copia;

        System.out.println("\n--- Objetos: serializar y deserializar ---");
        try {
            fichero = File.createTempFile("repaso_alumno", ".dat");

            try (ObjectOutputStream salida = new ObjectOutputStream(new FileOutputStream(fichero))) {
                salida.writeObject(original);
            }
            try (ObjectInputStream entrada = new ObjectInputStream(new FileInputStream(fichero))) {
                copia = (Alumno) entrada.readObject();
                System.out.println("Original: " + original);
                System.out.println("Copia leida: " + copia);
                System.out.println("Son el mismo objeto? " + (original == copia));
            }
        } catch (IOException | ClassNotFoundException error) {
            System.out.println("Error con el objeto: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }
    }

    private static void demoFicheroInexistente() {
        String ruta = "ruta_que_no_existe.txt";

        System.out.println("\n--- Fichero inexistente ---");
        try (BufferedReader lector = new BufferedReader(new FileReader(ruta))) {
            System.out.println(lector.readLine());
        } catch (FileNotFoundException error) {
            System.out.println("No se encuentra el fichero: " + ruta);
        } catch (IOException error) {
            System.out.println("Error de lectura: " + error.getMessage());
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoFicheroTexto(teclado);
        demoSerializacion();
        demoFicheroInexistente();
    }
}
