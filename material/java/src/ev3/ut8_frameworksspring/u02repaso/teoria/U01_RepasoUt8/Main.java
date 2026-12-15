package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

/**
 * Teoria: repaso de UT8 (Spring). Mini aplicacion por capas con un contenedor que usa
 * anotaciones propias y reflexion. Java puro: no hace falta Spring en el classpath.
 *
 * Objetivo: repasar con un solo ejemplo las ideas de la UT8 y ver que Spring las automatiza.
 *
 * Conceptos que se repasan.
 * IoC y DI: el contenedor crea los objetos y entrega las dependencias por constructor.
 * Beans: clases marcadas con {@code @Componente} (en Spring serian {@code @Component},
 * {@code @Service} o {@code @Repository}). Solo el contenedor las instancia.
 * Autowiring por constructor: el contenedor lee los parametros del constructor con reflexion
 * y pide cada tipo de forma recursiva.
 * Contrato frente a implementacion: se pide la interfaz y el contenedor decide la clase
 * concreta (en Spring, el bean que cumple ese tipo).
 * Configuracion externa: valores leidos de un {@code Properties}, como
 * {@code application.properties} y {@code @Value}.
 * Arquitectura por capas: Controlador (entrada y salida), Servicio (reglas de negocio),
 * Repositorio (datos). Cada capa solo conoce a la de debajo, y siempre por su interfaz.
 * Errores del contenedor: bean que falta, clase sin marcar y dependencia circular.
 *
 * Como lo hace Spring: escanea el classpath en busca de anotaciones ({@code @ComponentScan}),
 * construye un grafo de dependencias, lo comprueba y crea los singleton al arrancar. Con
 * Spring Boot, {@code @SpringBootApplication} activa todo eso con una sola anotacion.
 *
 * Esta demo registra las implementaciones, pide el controlador, ejecuta un caso de uso por
 * las tres capas y provoca los errores tipicos del contenedor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        ContenedorReflexivo contenedor;
        ControladorProductos controlador, controladorDos;
        ServicioProductos servicio;

        contenedor = new ContenedorReflexivo();
        contenedor.registrar(RepositorioProductos.class, RepositorioEnMemoria.class);

        System.out.println("1) El contenedor crea la cadena Controlador -> Servicio -> Repositorio");
        controlador = contenedor.obtener(ControladorProductos.class);
        servicio = controlador.getServicio();

        System.out.println("\n2) Caso de uso por las tres capas");
        servicio.alta("Cuaderno", 3.50);
        servicio.alta("Mochila", 25.00);
        servicio.alta("Boligrafo", 1.20);
        servicio.baja("Boligrafo");
        controlador.mostrarCatalogo();

        System.out.println("\n3) Singleton: el contenedor devuelve el mismo controlador");
        controladorDos = contenedor.obtener(ControladorProductos.class);
        System.out.println("Mismo controlador: " + (controlador == controladorDos));

        System.out.println("\n4) Regla de negocio: el servicio rechaza datos invalidos");
        try {
            servicio.alta("", 10);
        } catch (IllegalArgumentException ex) {
            System.out.println("Rechazado: " + ex.getMessage());
        }

        System.out.println("\n5) Errores tipicos del contenedor");
        try {
            contenedor.obtener(SinAnotar.class);
        } catch (IllegalStateException ex) {
            System.out.println("Error: " + ex.getMessage());
        }
        try {
            contenedor.obtener(CicloA.class);
        } catch (IllegalStateException ex) {
            System.out.println("Error: " + ex.getMessage());
        }
    }
}
