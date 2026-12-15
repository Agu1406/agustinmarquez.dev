package ev3.ut8_frameworksspring.u01spring.teoria.U01_Spring;

/**
 * Teoria: Spring Framework. Inversion de control (IoC) e inyeccion de dependencias (DI).
 *
 * Objetivo: entender la idea que hay debajo de Spring antes de usar Spring. Este paquete no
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
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        NotificadorAcoplado acoplado;
        Notificador manualEmail, manualSms, pruebaConFalso, notificadorPrototypeUno, notificadorPrototypeDos;
        MensajeroFalso falso;
        ContenedorSimple contenedor;
        ServicioPedidos servicioUno, servicioDos;
        Mensajero mensajeroUno, mensajeroDos;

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
