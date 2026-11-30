package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Dado el array de respuestas si, SI, no, Si, tal vez y si, cuenta cuantas son si sin
 * distinguir mayusculas, cuantas son no y cuantas no son ni lo uno ni lo otro.
 *
 * SOLUCIÓN: Un for recorre el array. equalsIgnoreCase cuenta los si y los no. Las respuestas
 * que no coinciden con ninguna van al contador de otras.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E50_ContarCoincidencias_Resuelto {
    public static void main(String[] args) {
        String[] respuestas = {"si", "SI", "no", "Si", "tal vez", "si"};
        int cuentaSi = 0;
        int cuentaNo = 0;
        int cuentaOtras = 0;
        int posicion;

        for (posicion = 0; posicion < respuestas.length; posicion++) {
            if (respuestas[posicion].equalsIgnoreCase("si")) {
                cuentaSi++;
            } else if (respuestas[posicion].equalsIgnoreCase("no")) {
                cuentaNo++;
            } else {
                cuentaOtras++;
            }
        }
        System.out.println("Si: " + cuentaSi);
        System.out.println("No: " + cuentaNo);
        System.out.println("Otras: " + cuentaOtras);
    }
}
