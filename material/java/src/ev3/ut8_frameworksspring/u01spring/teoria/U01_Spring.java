package ev3.ut8_frameworksspring.u01spring.teoria;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

/**
 * Teoria: Spring Framework. Inversion de control (IoC) e inyeccion de dependencias (DI).
 *
 * Objetivo: entender la idea que hay debajo de Spring antes de usar Spring. Este archivo no
 * necesita Spring ni Spring Boot en el classpath: simula un contenedor muy simple con Java puro
 * para ver que hace el framework por dentro.
 *
 * Problema de partida. Una clase que crea sus propias dependencias con {@code new} queda
 * pegada a una implementacion concreta. No se puede cambiar el envio de email por SMS sin
 * tocar la clase, y tampoco se puede probar con un doble falso.
 *
 * Inversion de control (IoC). En vez de que cada clase construya lo que necesita, alguien
 * externo (el contenedor) crea los objetos y decide como se conectan. El control del ciclo de
 * vida se invierte: la clase deja de mandar sobre sus dependencias.
 *
 * Inyeccion de dependencias (DI). Es la tecnica con la que se aplica IoC. La clase declara
 * lo que necesita (normalmente una interfaz) y se lo entregan desde fuera. Hay tres formas:
 * por constructor (la recomendada, el objeto nace completo y las dependencias pueden ser
 * {@code final}), por setter (dependencias opcionales) y por campo (comoda pero dificil de
 * probar, no se recomienda).
 *
 * Bean. Es un objeto cuyo ciclo de vida gestiona el contenedor. Cada bean tiene un nombre
 * y un tipo. Alcance (scope) habitual: singleton, una sola instancia compartida (el valor por
 * defecto en Spring); prototype, una instancia nueva cada vez que se pide.
 *
 * Contenedor. En Spring es el {@code ApplicationContext}. Lee la configuracion, crea los
 * beans, resuelve las dependencias entre ellos y los entrega cuando se piden.
 *
 * Equivalencias con Spring real (solo como referencia, aqui no se usan):
 * {@code @Component}, {@code @Service} y {@code @Repository} marcan una clase como bean.
 * {@code @Autowired} pide la inyeccion de una dependencia. {@code @Configuration} y
 * {@code @Bean} declaran beans en un metodo de configuracion, igual que las funciones que
 * registramos en el contenedor de esta demo. {@code @Scope("prototype")} cambia el alcance.
 * {@code @SpringBootApplication} arranca el contexto con autoconfiguracion.
 *
 * Esta demo: primero una clase acoplada, luego la misma logica con DI manual, y por ultimo
 * un {@code ContenedorSimple} que registra beans singleton y prototype, resuelve
 * dependencias y permite cambiar de implementacion en un solo sitio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Spring {

    /**
     * Contrato: cualquier forma de enviar un mensaje.
     */
    interface Mensajero {
        String enviar(String destino, String texto);
    }

    /**
     * Implementacion concreta: email.
     */
    static class EmailMensajero implements Mensajero {
        @Override
        public String enviar(String destino, String texto) {
            return "EMAIL a " + destino + ": " + texto;
        }
    }

    /**
     * Implementacion concreta: SMS.
     */
    static class SmsMensajero implements Mensajero {
        @Override
        public String enviar(String destino, String texto) {
            return "SMS a " + destino + ": " + texto;
        }
    }

    /**
     * Doble falso para probar: no envia nada, solo recuerda el ultimo mensaje.
     */
    static class MensajeroFalso implements Mensajero {
        private String ultimoMensaje = "";

        @Override
        public String enviar(String destino, String texto) {
            ultimoMensaje = destino + "|" + texto;
            return "FALSO (guardado)";
        }

        String getUltimoMensaje() {
            return ultimoMensaje;
        }
    }

    /**
     * Clase ACOPLADA: crea su dependencia con new. Solo puede usar email.
     */
    static class NotificadorAcoplado {
        private final EmailMensajero mensajero = new EmailMensajero();

        String avisar(String usuario, String texto) {
            return mensajero.enviar(usuario, texto);
        }
    }

    /**
     * Clase con DI por constructor: recibe la dependencia desde fuera.
     */
    static class Notificador {
        private final Mensajero mensajero;

        Notificador(Mensajero mensajero) {
            this.mensajero = mensajero;
        }

        String avisar(String usuario, String texto) {
            return mensajero.enviar(usuario, texto);
        }
    }

    /**
     * Segunda capa para ver dependencias encadenadas: Servicio depende de Notificador.
     */
    static class ServicioPedidos {
        private final Notificador notificador;

        ServicioPedidos(Notificador notificador) {
            this.notificador = notificador;
        }

        String confirmarPedido(String cliente, int numeroPedido) {
            return notificador.avisar(cliente, "Pedido " + numeroPedido + " confirmado");
        }
    }

    /**
     * Contenedor IoC minimo. Guarda definiciones de beans (nombre, fabrica, alcance) y crea
     * los objetos cuando alguien los pide. La fabrica recibe el propio contenedor para poder
     * pedir las dependencias, igual que un metodo {@code @Bean} recibe otros beans.
     */
    static class ContenedorSimple {
        private final Map<String, Function<ContenedorSimple, Object>> fabricas = new HashMap<>();
        private final Map<String, Boolean> esSingleton = new HashMap<>();
        private final Map<String, Object> instancias = new HashMap<>();

        void registrarSingleton(String nombre, Function<ContenedorSimple, Object> fabrica) {
            fabricas.put(nombre, fabrica);
            esSingleton.put(nombre, true);
        }

        void registrarPrototype(String nombre, Function<ContenedorSimple, Object> fabrica) {
            fabricas.put(nombre, fabrica);
            esSingleton.put(nombre, false);
        }

        <T> T obtener(String nombre, Class<T> tipo) {
            Function<ContenedorSimple, Object> fabrica;
            Object bean;

            fabrica = fabricas.get(nombre);
            if (fabrica == null) {
                throw new IllegalStateException("No existe el bean '" + nombre + "'");
            }
            if (esSingleton.get(nombre)) {
                bean = instancias.get(nombre);
                if (bean == null) {
                    bean = fabrica.apply(this);
                    instancias.put(nombre, bean);
                }
            } else {
                bean = fabrica.apply(this);
            }
            return tipo.cast(bean);
        }
    }

    public static void main(String[] args) {
        NotificadorAcoplado acoplado;
        Notificador manualEmail;
        Notificador manualSms;
        MensajeroFalso falso;
        Notificador pruebaConFalso;
        ContenedorSimple contenedor;
        ServicioPedidos servicioUno;
        ServicioPedidos servicioDos;
        Mensajero mensajeroUno;
        Mensajero mensajeroDos;
        Notificador notificadorPrototypeUno;
        Notificador notificadorPrototypeDos;

        System.out.println("1) Clase acoplada (new dentro de la clase)");
        acoplado = new NotificadorAcoplado();
        System.out.println(acoplado.avisar("ana@ejemplo.dev", "Hola"));

        System.out.println("\n2) DI manual por constructor: cambiamos la pieza sin tocar la clase");
        manualEmail = new Notificador(new EmailMensajero());
        manualSms = new Notificador(new SmsMensajero());
        System.out.println(manualEmail.avisar("ana@ejemplo.dev", "Hola"));
        System.out.println(manualSms.avisar("600111222", "Hola"));

        System.out.println("\n3) Pruebas: inyectamos un doble falso");
        falso = new MensajeroFalso();
        pruebaConFalso = new Notificador(falso);
        System.out.println(pruebaConFalso.avisar("luis", "Prueba"));
        System.out.println("Lo que recibio el falso: " + falso.getUltimoMensaje());

        System.out.println("\n4) Contenedor simple (IoC): el contenedor crea y conecta");
        contenedor = new ContenedorSimple();
        contenedor.registrarSingleton("mensajero", c -> new EmailMensajero());
        contenedor.registrarSingleton("notificador",
                c -> new Notificador(c.obtener("mensajero", Mensajero.class)));
        contenedor.registrarSingleton("servicioPedidos",
                c -> new ServicioPedidos(c.obtener("notificador", Notificador.class)));
        servicioUno = contenedor.obtener("servicioPedidos", ServicioPedidos.class);
        System.out.println(servicioUno.confirmarPedido("marta", 101));

        System.out.println("\n5) Singleton: dos peticiones, la misma instancia");
        servicioDos = contenedor.obtener("servicioPedidos", ServicioPedidos.class);
        mensajeroUno = contenedor.obtener("mensajero", Mensajero.class);
        mensajeroDos = contenedor.obtener("mensajero", Mensajero.class);
        System.out.println("Mismo servicio: " + (servicioUno == servicioDos));
        System.out.println("Mismo mensajero: " + (mensajeroUno == mensajeroDos));

        System.out.println("\n6) Prototype: una instancia nueva en cada peticion");
        contenedor.registrarPrototype("notificadorTemporal",
                c -> new Notificador(c.obtener("mensajero", Mensajero.class)));
        notificadorPrototypeUno = contenedor.obtener("notificadorTemporal", Notificador.class);
        notificadorPrototypeDos = contenedor.obtener("notificadorTemporal", Notificador.class);
        System.out.println("Mismo notificador temporal: " + (notificadorPrototypeUno == notificadorPrototypeDos));

        System.out.println("\n7) Cambiar de email a SMS tocando solo el registro");
        contenedor = new ContenedorSimple();
        contenedor.registrarSingleton("mensajero", c -> new SmsMensajero());
        contenedor.registrarSingleton("notificador",
                c -> new Notificador(c.obtener("mensajero", Mensajero.class)));
        contenedor.registrarSingleton("servicioPedidos",
                c -> new ServicioPedidos(c.obtener("notificador", Notificador.class)));
        servicioUno = contenedor.obtener("servicioPedidos", ServicioPedidos.class);
        System.out.println(servicioUno.confirmarPedido("marta", 102));
        System.out.println("ServicioPedidos y Notificador no cambiaron ni una linea.");
    }
}
