package ev3.ut8_frameworksspring.u02repaso.teoria;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import java.lang.reflect.Constructor;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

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
public class U01_RepasoUt8 {

    /**
     * Anotacion propia equivalente a {@code @Component}. Se conserva en tiempo de ejecucion
     * para poder leerla con reflexion.
     */
    @Retention(RetentionPolicy.RUNTIME)
    @Target(ElementType.TYPE)
    @interface Componente {
    }

    /**
     * Datos de un producto. La baja es logica: se inactiva, no se borra.
     */
    static class Producto {
        private final String nombre;
        private final double precioBase;
        private boolean activo;

        Producto(String nombre, double precioBase) {
            this.nombre = nombre;
            this.precioBase = precioBase;
            this.activo = true;
        }

        String getNombre() {
            return nombre;
        }

        double getPrecioBase() {
            return precioBase;
        }

        boolean isActivo() {
            return activo;
        }

        void inactivar() {
            this.activo = false;
        }
    }

    /**
     * Configuracion externa, equivalente a leer {@code application.properties}.
     */
    @Componente
    static class Configuracion {
        private final Properties propiedades = new Properties();

        Configuracion() {
            propiedades.setProperty("app.nombre", "Tienda de aula");
            propiedades.setProperty("app.iva", "21");
        }

        String get(String clave, String valorPorDefecto) {
            return propiedades.getProperty(clave, valorPorDefecto);
        }
    }

    /**
     * Contrato de la capa de datos.
     */
    interface RepositorioProductos {
        void guardar(Producto producto);

        Producto buscar(String nombre);

        List<Producto> listarActivos();
    }

    /**
     * Implementacion en memoria. Podria cambiarse por JDBC sin tocar el servicio.
     */
    @Componente
    static class RepositorioEnMemoria implements RepositorioProductos {
        private final Map<String, Producto> productos = new HashMap<>();

        @Override
        public void guardar(Producto producto) {
            productos.put(producto.getNombre(), producto);
        }

        @Override
        public Producto buscar(String nombre) {
            return productos.get(nombre);
        }

        @Override
        public List<Producto> listarActivos() {
            List<Producto> activos;

            activos = new ArrayList<>();
            for (Producto producto : productos.values()) {
                if (producto.isActivo()) {
                    activos.add(producto);
                }
            }
            return activos;
        }
    }

    /**
     * Capa de negocio: valida y calcula. Depende del contrato, no de la implementacion.
     */
    @Componente
    static class ServicioProductos {
        private final RepositorioProductos repositorio;
        private final Configuracion configuracion;

        ServicioProductos(RepositorioProductos repositorio, Configuracion configuracion) {
            this.repositorio = repositorio;
            this.configuracion = configuracion;
        }

        void alta(String nombre, double precioBase) {
            if (nombre == null || nombre.trim().isEmpty()) {
                throw new IllegalArgumentException("El nombre es obligatorio");
            }
            if (precioBase <= 0) {
                throw new IllegalArgumentException("El precio debe ser mayor que cero");
            }
            repositorio.guardar(new Producto(nombre, precioBase));
        }

        double precioConIva(String nombre) {
            Producto producto;
            double iva;

            producto = repositorio.buscar(nombre);
            if (producto == null) {
                throw new IllegalArgumentException("No existe el producto " + nombre);
            }
            iva = Double.parseDouble(configuracion.get("app.iva", "0"));
            return producto.getPrecioBase() * (1 + iva / 100);
        }

        void baja(String nombre) {
            Producto producto;

            producto = repositorio.buscar(nombre);
            if (producto != null) {
                producto.inactivar();
            }
        }

        List<Producto> catalogo() {
            return repositorio.listarActivos();
        }
    }

    /**
     * Capa de entrada: formatea la salida para el usuario.
     */
    @Componente
    static class ControladorProductos {
        private final ServicioProductos servicio;
        private final Configuracion configuracion;

        ControladorProductos(ServicioProductos servicio, Configuracion configuracion) {
            this.servicio = servicio;
            this.configuracion = configuracion;
        }

        void mostrarCatalogo() {
            System.out.println("== " + configuracion.get("app.nombre", "Sin nombre") + " ==");
            for (Producto producto : servicio.catalogo()) {
                System.out.println(producto.getNombre() + " -> "
                        + String.format("%.2f", servicio.precioConIva(producto.getNombre())) + " EUR con IVA");
            }
        }

        ServicioProductos getServicio() {
            return servicio;
        }
    }

    /**
     * Dos beans que se piden el uno al otro: el contenedor debe detectar el ciclo.
     */
    @Componente
    static class CicloA {
        CicloA(CicloB otro) {
        }
    }

    @Componente
    static class CicloB {
        CicloB(CicloA otro) {
        }
    }

    /**
     * Clase sin anotar: el contenedor no debe crearla.
     */
    static class SinAnotar {
    }

    /**
     * Contenedor con reflexion: resuelve el constructor, pide cada parametro y cachea
     * singletons. Detecta clases sin marcar y dependencias circulares.
     */
    static class ContenedorReflexivo {
        private final Map<Class<?>, Class<?>> implementaciones;
        private final Map<Class<?>, Object> singletons;
        private final Set<Class<?>> enCreacion;
        implementaciones = new HashMap<>();
        singletons = new HashMap<>();
        enCreacion = new HashSet<>();

        void registrar(Class<?> contrato, Class<?> implementacion) {
            implementaciones.put(contrato, implementacion);
        }

        <T> T obtener(Class<T> tipo) {
            Class<?> clase;
            Constructor<?> constructor;
            Class<?>[] tiposParametros;
            Object[] argumentos;
            Object bean;
            int posicion;

            bean = singletons.get(tipo);
            if (bean != null) {
                return tipo.cast(bean);
            }
            clase = implementaciones.getOrDefault(tipo, tipo);
            if (!clase.isAnnotationPresent(Componente.class)) {
                throw new IllegalStateException(clase.getSimpleName() + " no esta anotada con @Componente");
            }
            if (!enCreacion.add(clase)) {
                throw new IllegalStateException("Dependencia circular en " + clase.getSimpleName());
            }
            try {
                constructor = clase.getDeclaredConstructors()[0];
                constructor.setAccessible(true);
                tiposParametros = constructor.getParameterTypes();
                argumentos = new Object[tiposParametros.length];
                for (posicion = 0; posicion < tiposParametros.length; posicion++) {
                    argumentos[posicion] = obtener(tiposParametros[posicion]);
                }
                bean = constructor.newInstance(argumentos);
            } catch (ReflectiveOperationException ex) {
                throw new IllegalStateException("No se pudo crear " + clase.getSimpleName(), ex);
            } finally {
                enCreacion.remove(clase);
            }
            singletons.put(tipo, bean);
            return tipo.cast(bean);
        }
    }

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
