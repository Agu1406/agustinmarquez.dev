package ev2.EX2.E02_ExamenRA246.E02_ContrasenaSegura;

import java.util.Scanner;

/**
 * Contraseña — resuelto.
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
        String clave;
        boolean corta, faltaMay, faltaMin, faltaNum, tieneEspacio;
        int posicion;
        char letra;

        clave = teclado.nextLine();
        corta = clave.length() < 8;
        faltaMay = true;
        faltaMin = true;
        faltaNum = true;
        tieneEspacio = false;
        posicion = 0;

        while (posicion < clave.length()) {
            letra = clave.charAt(posicion);
            if (Character.isUpperCase(letra)) {
                faltaMay = false;
            }
            if (Character.isLowerCase(letra)) {
                faltaMin = false;
            }
            if (Character.isDigit(letra)) {
                faltaNum = false;
            }
            if (letra == ' ') {
                tieneEspacio = true;
            }
            posicion++;
        }

        if (!corta && !faltaMay && !faltaMin && !faltaNum && !tieneEspacio) {
            System.out.println("Contraseña segura");
            return;
        }
        System.out.println("Contraseña débil:");
        if (corta) {
            System.out.println("- Tiene menos de 8 caracteres");
        }
        if (faltaMay) {
            System.out.println("- Le falta una mayúscula");
        }
        if (faltaMin) {
            System.out.println("- Le falta una minúscula");
        }
        if (faltaNum) {
            System.out.println("- Le falta un número");
        }
        if (tieneEspacio) {
            System.out.println("- Tiene espacios");
        }
    }
}
