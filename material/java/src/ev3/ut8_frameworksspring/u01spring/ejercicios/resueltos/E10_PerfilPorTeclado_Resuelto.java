package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Pide por teclado el perfil (dev o prod) hasta que sea valido. Segun el perfil, el contenedor registra RepositorioMemoria o RepositorioArchivo y el servicio funciona igual con cualquiera de los dos.
 *
 * SOLUCIÓN: Un do-while repite la pregunta hasta que el perfil sea dev o prod. Un if decide que implementacion se registra. ServicioAvisos solo conoce la interfaz Repositorio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_PerfilPorTeclado_Resuelto {
    interface Repositorio {
        void guardar(String aviso);
    }

    static class RepositorioMemoria implements Repositorio {
        @Override
        public void guardar(String aviso) {
            System.out.println("[memoria] guardado: " + aviso);
        }
    }

    static class RepositorioArchivo implements Repositorio {
        @Override
        public void guardar(String aviso) {
            System.out.println("[archivo avisos.txt] escrito: " + aviso);
        }
    }

    static class ServicioAvisos {
        private final Repositorio repositorio;

        ServicioAvisos(Repositorio repositorio) {
            this.repositorio = repositorio;
        }

        void avisar(String texto) {
            repositorio.guardar(texto);
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String perfil;
        Repositorio repositorio;
        ServicioAvisos servicio;

        do {
            System.out.print("Perfil (dev/prod): ");
            perfil = teclado.nextLine().trim().toLowerCase();
        } while (!perfil.equals("dev") && !perfil.equals("prod"));

        if (perfil.equals("dev")) {
            repositorio = new RepositorioMemoria();
        } else {
            repositorio = new RepositorioArchivo();
        }
        servicio = new ServicioAvisos(repositorio);

        System.out.println("Perfil activo: " + perfil);
        servicio.avisar("Clase de Spring a las 10:00");
    }
}
