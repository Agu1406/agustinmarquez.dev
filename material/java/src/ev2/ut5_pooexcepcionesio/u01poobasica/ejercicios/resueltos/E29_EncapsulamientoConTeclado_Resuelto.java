package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea la clase {@code Termostato} con {@code temperatura} privada.
 * {@code setTemperatura} acepta de 5 a 30 grados y devuelve {@code true} si la guardó.
 * Lee la temperatura por teclado y muestra si fue aceptada.
 *
 * SOLUCIÓN: El setter devuelve un booleano para informar del resultado. El programa pide
 * el dato con {@code nextInt}, intenta guardarlo y avisa según el valor devuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E29_EncapsulamientoConTeclado_Resuelto {

    static class Termostato {
        private int temperatura = 20;

        public int getTemperatura() {
            return temperatura;
        }

        public boolean setTemperatura(int temperatura) {
            if (temperatura >= 5 && temperatura <= 30) {
                this.temperatura = temperatura;
                return true;
            }
            return false;
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        Termostato termostato;
        teclado = new Scanner(System.in);
        termostato = new Termostato();
        int temperaturaDeseada;
        boolean aceptada;

        System.out.print("Temperatura deseada: ");
        temperaturaDeseada = teclado.nextInt();
        aceptada = termostato.setTemperatura(temperaturaDeseada);

        if (aceptada) {
            System.out.println("Temperatura fijada en " + termostato.getTemperatura());
        } else {
            System.out.println("Valor fuera de rango. Se mantiene " + termostato.getTemperatura());
        }
    }
}
