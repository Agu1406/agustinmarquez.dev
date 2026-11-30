package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.practicas.madriduaxsistemajuegoajedrez;

import ev3.ut6_pooavanzadaestructuras.u02polimorfismo.practicas.madriduaxsistemajuegoajedrez.ejercicio3.PartidaAjedrez;
import ev3.ut6_pooavanzadaestructuras.u02polimorfismo.practicas.madriduaxsistemajuegoajedrez.ejercicio3.Peon;
import ev3.ut6_pooavanzadaestructuras.u02polimorfismo.practicas.madriduaxsistemajuegoajedrez.ejercicio3.Pieza;

import java.util.Scanner;

public class Main_SIN_RESOLVER {
    private static PartidaAjedrez partida;
    private static Scanner teclado = new Scanner(System.in);

    public static void main(String[] args) {
        partida = new PartidaAjedrez();
        boolean salir = false;

        while (!salir) {
            mostrarMenu();
            int opcion = teclado.nextInt();
            teclado.nextLine(); // Consumir el salto de linea

            switch (opcion) {
                case 1:
                    iniciarNuevaPartida();
                    break;
                case 2:
                    realizarMovimiento();
                    break;
                case 3:
                    mostrarTablero();
                    break;
                case 4:
                    mostrarMovimientosRealizados();
                    break;
                case 5:
                    consultarPosicion();
                    break;
                case 6:
                    mostrarEstadoPartida();
                    break;
                case 0:
                    salir = true;
                    System.out.println("!Gracias por jugar!");
                    break;
                default:
                    System.out.println("Opcion no valida. Por favor, intente de nuevo.");
            }
        }    }

    private static void mostrarMenu() {
        System.out.println("\n=== MENU DEL JUEGO DE AJEDREZ ===");
        System.out.println("1. Iniciar nueva partida");
        System.out.println("2. Realizar movimiento");
        System.out.println("3. Mostrar tablero");
        System.out.println("4. Mostrar movimientos realizados");
        System.out.println("5. Consultar posicion");
        System.out.println("6. Mostrar estado de la partida");
        System.out.println("0. Salir");
        System.out.print("Seleccione una opcion: ");
    }

    private static void iniciarNuevaPartida() {
        System.out.print("Nombre del jugador con piezas blancas: ");
        String jugadorBlancas = teclado.nextLine();
        System.out.print("Nombre del jugador con piezas negras: ");
        String jugadorNegras = teclado.nextLine();
        
        partida.iniciarPartida(jugadorBlancas, jugadorNegras);
        System.out.println("\nPartida iniciada. Estado inicial del tablero:");
        partida.mostrarTablero();
    }

    private static void realizarMovimiento() {
        System.out.println("Ingrese el movimiento en formato 'e2-e4': ");
        String movimiento = teclado.nextLine();
        
        if (partida.realizarMovimiento(movimiento)) {
            System.out.println("Movimiento realizado correctamente.");
            partida.mostrarTablero();
        } else {
            System.out.println("Movimiento no valido. Intente de nuevo.");
        }
    }

    private static void mostrarTablero() {
        partida.mostrarTablero();
    }

    private static void mostrarMovimientosRealizados() {
        System.out.println("\nMovimientos realizados en la partida:");
        for (String movimiento : partida.obtenerMovimientos()) {
            System.out.println(movimiento);
        }
    }

    private static void consultarPosicion() {
        System.out.print("Ingrese la posicion a consultar (ejemplo: e4): ");
        String posicion = teclado.nextLine();
        Pieza pieza = partida.obtenerPiezaEnPosicion(posicion);
        
        if (pieza != null) {
            System.out.println("Pieza en " + posicion + ": " + 
                (pieza instanceof Peon ? "Peon" : "Torre") + " " + pieza.getColor());
            System.out.println("Movimientos posibles desde esta posicion:");
            for (String mov : partida.obtenerMovimientosPosibles(posicion)) {
                System.out.println("- " + mov);
            }
        } else {
            System.out.println("No hay ninguna pieza en esa posicion.");
        }
    }

    private static void mostrarEstadoPartida() {
        if (partida == null || partida.obtenerMovimientos().isEmpty()) {
            System.out.println("\nNo hay ninguna partida en curso. Por favor, inicie una nueva partida.");
            return;
        }
        
        System.out.println("\nEstado actual de la partida:");
        System.out.println("?Jaque mate? " + partida.esJaqueMate());
        System.out.println("?Empate? " + partida.esEmpate());
    }
} 
