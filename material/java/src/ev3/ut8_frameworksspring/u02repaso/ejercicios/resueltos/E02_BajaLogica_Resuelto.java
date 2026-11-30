package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * OBJETIVO: Crea un repositorio de clientes con baja logica: dar de baja no borra el cliente, lo marca como inactivo. Debe poder listar solo los activos y contar los inactivos.
 *
 * SOLUCIÓN: Cada Cliente tiene un campo activo. darDeBaja lo pone a false y conserva el objeto. listarActivos filtra por ese campo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_BajaLogica_Resuelto {
    static class Cliente {
        private final String nombre;
        private boolean activo = true;

        Cliente(String nombre) {
            this.nombre = nombre;
        }

        String getNombre() {
            return nombre;
        }

        boolean isActivo() {
            return activo;
        }

        void inactivar() {
            activo = false;
        }
    }

    static class RepositorioClientes {
        private final Map<String, Cliente> clientes = new HashMap<>();

        void guardar(Cliente cliente) {
            clientes.put(cliente.getNombre(), cliente);
        }

        void darDeBaja(String nombre) {
            Cliente cliente;

            cliente = clientes.get(nombre);
            if (cliente != null) {
                cliente.inactivar();
            }
        }

        List<String> listarActivos() {
            List<String> activos;

            activos = new ArrayList<>();
            for (Cliente cliente : clientes.values()) {
                if (cliente.isActivo()) {
                    activos.add(cliente.getNombre());
                }
            }
            return activos;
        }

        int contarInactivos() {
            int contador;

            contador = 0;
            for (Cliente cliente : clientes.values()) {
                if (!cliente.isActivo()) {
                    contador++;
                }
            }
            return contador;
        }
    }

    public static void main(String[] args) {
        RepositorioClientes repositorio;

        repositorio = new RepositorioClientes();
        repositorio.guardar(new Cliente("Ana"));
        repositorio.guardar(new Cliente("Luis"));
        repositorio.guardar(new Cliente("Sara"));

        repositorio.darDeBaja("Luis");

        System.out.println("Activos: " + repositorio.listarActivos());
        System.out.println("Inactivos conservados: " + repositorio.contarInactivos());
    }
}
