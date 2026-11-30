package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

import java.util.Scanner;

/**
 * OBJETIVO: Crea la clase {@code Termostato} con {@code temperatura} privada.
 * {@code setTemperatura} acepta de 5 a 30 grados y devuelve {@code true} si la guardó.
 * Lee la temperatura por teclado y muestra si fue aceptada.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E29_EncapsulamientoConTeclado_Pendiente {

    static class Termostato {
        private int temperatura = 20;

        public int getTemperatura() {
            return temperatura;
        }

        public boolean setTemperatura(int temperatura) {
            // TODO: guardar solo si esta entre 5 y 30; devolver si se guardo.
            return false;
        }
    }

    public static void main(String[] args) {
        // TODO 1: declarar teclado, un Termostato y las variables al inicio.
        // TODO 2: leer la temperatura deseada.
        // TODO 3: intentar guardarla y mostrar el resultado.
    }
}
