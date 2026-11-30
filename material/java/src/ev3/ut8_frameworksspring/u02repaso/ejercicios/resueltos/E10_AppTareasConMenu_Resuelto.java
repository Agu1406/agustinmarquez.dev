package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * OBJETIVO: Programa una mini aplicacion de tareas por capas con menu por teclado: 1 anotar, 2 listar pendientes, 3 completar (baja logica), 0 salir. La conexion de capas se hace una sola vez al principio de main.
 *
 * SOLUCIÓN: Un do-while muestra el menu hasta que se elige 0 y un switch ejecuta cada opcion contra el controlador. El servicio valida y el repositorio inactiva la tarea en vez de borrarla.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_AppTareasConMenu_Resuelto {
    static class Tarea {
        private final String texto;
        private boolean hecha;

        Tarea(String texto) {
            this.texto = texto;
        }

        String getTexto() {
            return texto;
        }

        boolean isHecha() {
            return hecha;
        }

        void completar() {
            hecha = true;
        }
    }

    static class RepositorioTareas {
        private final List<Tarea> tareas = new ArrayList<>();

        void guardar(Tarea tarea) {
            tareas.add(tarea);
        }

        List<Tarea> listar() {
            return tareas;
        }
    }

    static class ServicioTareas {
        private final RepositorioTareas repositorio;

        ServicioTareas(RepositorioTareas repositorio) {
            this.repositorio = repositorio;
        }

        void anotar(String texto) {
            if (texto.trim().isEmpty()) {
                throw new IllegalArgumentException("La tarea no puede estar vacia");
            }
            repositorio.guardar(new Tarea(texto.trim()));
        }

        List<Tarea> pendientes() {
            List<Tarea> pendientes;

            pendientes = new ArrayList<>();
            for (Tarea tarea : repositorio.listar()) {
                if (!tarea.isHecha()) {
                    pendientes.add(tarea);
                }
            }
            return pendientes;
        }

        void completar(int numero) {
            List<Tarea> pendientes;

            pendientes = pendientes();
            if (numero < 1 || numero > pendientes.size()) {
                throw new IllegalArgumentException("No existe la tarea " + numero);
            }
            pendientes.get(numero - 1).completar();
        }
    }

    static class ControladorTareas {
        private final ServicioTareas servicio;

        ControladorTareas(ServicioTareas servicio) {
            this.servicio = servicio;
        }

        void anotar(String texto) {
            try {
                servicio.anotar(texto);
                System.out.println("Tarea anotada");
            } catch (IllegalArgumentException ex) {
                System.out.println("Error: " + ex.getMessage());
            }
        }

        void listar() {
            List<Tarea> pendientes;
            int posicion;

            pendientes = servicio.pendientes();
            if (pendientes.isEmpty()) {
                System.out.println("No hay tareas pendientes");
                return;
            }
            for (posicion = 0; posicion < pendientes.size(); posicion++) {
                System.out.println((posicion + 1) + ". " + pendientes.get(posicion).getTexto());
            }
        }

        void completar(int numero) {
            try {
                servicio.completar(numero);
                System.out.println("Tarea completada");
            } catch (IllegalArgumentException ex) {
                System.out.println("Error: " + ex.getMessage());
            }
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ControladorTareas controlador;
        int opcion;
        String texto;

        controlador = new ControladorTareas(new ServicioTareas(new RepositorioTareas()));

        do {
            System.out.println("\n1. Anotar  2. Listar pendientes  3. Completar  0. Salir");
            System.out.print("Opcion: ");
            try {
                opcion = Integer.parseInt(teclado.nextLine().trim());
            } catch (NumberFormatException ex) {
                opcion = -1;
            }
            switch (opcion) {
                case 1:
                    System.out.print("Texto de la tarea: ");
                    texto = teclado.nextLine();
                    controlador.anotar(texto);
                    break;
                case 2:
                    controlador.listar();
                    break;
                case 3:
                    System.out.print("Numero de la tarea: ");
                    try {
                        controlador.completar(Integer.parseInt(teclado.nextLine().trim()));
                    } catch (NumberFormatException ex) {
                        System.out.println("Error: escribe un numero");
                    }
                    break;
                case 0:
                    System.out.println("Hasta pronto");
                    break;
                default:
                    System.out.println("Opcion no valida");
            }
        } while (opcion != 0);
    }
}
