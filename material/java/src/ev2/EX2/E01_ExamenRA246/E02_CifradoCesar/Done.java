package ev2.EX2.E01_ExamenRA246.E02_CifradoCesar;

import java.util.Scanner;

/**
 * César — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int desplazamiento;
        String cadena;
        String cadenaCifrada;
        int cambiadas;
        int posicion;
        char caracter;
        int indice;
        int nuevo;
        String minusculas;
        String mayusculas;

        minusculas = "abcdefghijklmnopqrstuvwxyz";
        mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        // 1) Leer el número de posiciones a mover (puede ser negativo o > 26).
        desplazamiento = teclado.nextInt();
        // Tras nextInt queda un salto de línea en el buffer; lo consumimos.
        teclado.nextLine();
        // 2) Leer el mensaje completo (puede tener espacios).
        cadena = teclado.nextLine();

        cadenaCifrada = "";
        cambiadas = 0;

        /*
         * Dejamos el desplazamiento entre 0 y 25 restando o sumando 26.
         * Ejemplo: 29 → 3; -1 → 25.
         */
        while (desplazamiento > 25) {
            desplazamiento = desplazamiento - 26;
        }
        while (desplazamiento < 0) {
            desplazamiento = desplazamiento + 26;
        }

        // Recorremos la cadena carácter a carácter (índices 0, 1, 2, …).
        for (posicion = 0; posicion < cadena.length(); posicion++) {
            caracter = cadena.charAt(posicion);

            // ¿Está en minúsculas? indexOf devuelve -1 si no la encuentra.
            indice = minusculas.indexOf(caracter);
            if (indice >= 0) {
                nuevo = indice + desplazamiento;
                // Si nos pasamos de la z, volvemos al principio.
                if (nuevo >= 26) {
                    nuevo = nuevo - 26;
                }
                cadenaCifrada = cadenaCifrada + minusculas.charAt(nuevo);
                cambiadas = cambiadas + 1;

                // ¿Está en mayúsculas?
            } else {
                indice = mayusculas.indexOf(caracter);
                if (indice >= 0) {
                    nuevo = indice + desplazamiento;
                    if (nuevo >= 26) {
                        nuevo = nuevo - 26;
                    }
                    cadenaCifrada = cadenaCifrada + mayusculas.charAt(nuevo);
                    cambiadas = cambiadas + 1;

                    // Espacio, coma, ñ, número… se deja igual.
                } else {
                    cadenaCifrada = cadenaCifrada + caracter;
                }
            }
        }

        System.out.println("Cifrado: " + cadenaCifrada);
        System.out.println("Letras cambiadas: " + cambiadas);
    }
}
