package ev2.EX2.E01_ExamenRA246.E02_CifradoCesar;

import java.util.Scanner;

/**
 * César — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int desplazamiento, cambiadas, posicion, indice, nuevo;
        String cadena, cadenaCifrada, minusculas, mayusculas;
        char caracter;

        minusculas = "abcdefghijklmnopqrstuvwxyz";
        mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        cadenaCifrada = "";
        cambiadas = 0;

        desplazamiento = teclado.nextInt();
        teclado.nextLine();
        cadena = teclado.nextLine();

        while (desplazamiento > 25) {
            desplazamiento = desplazamiento - 26;
        }
        while (desplazamiento < 0) {
            desplazamiento = desplazamiento + 26;
        }

        for (posicion = 0; posicion < cadena.length(); posicion++) {
            caracter = cadena.charAt(posicion);
            indice = minusculas.indexOf(caracter);
            if (indice >= 0) {
                nuevo = indice + desplazamiento;
                if (nuevo >= 26) {
                    nuevo = nuevo - 26;
                }
                cadenaCifrada = cadenaCifrada + minusculas.charAt(nuevo);
                cambiadas = cambiadas + 1;
            } else {
                indice = mayusculas.indexOf(caracter);
                if (indice >= 0) {
                    nuevo = indice + desplazamiento;
                    if (nuevo >= 26) {
                        nuevo = nuevo - 26;
                    }
                    cadenaCifrada = cadenaCifrada + mayusculas.charAt(nuevo);
                    cambiadas = cambiadas + 1;
                } else {
                    cadenaCifrada = cadenaCifrada + caracter;
                }
            }
        }

        System.out.println("Cifrado: " + cadenaCifrada);
        System.out.println("Letras cambiadas: " + cambiadas);
    }
}
