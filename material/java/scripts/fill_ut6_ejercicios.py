#!/usr/bin/env python3
"""Rellena ejercicios UT6 stub con contenido de aula (pendiente + resuelto)."""
from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src" / "ev3" / "ut6_pooavanzadaestructuras"

PIE = """ * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
"""


def jd_pendiente(objetivo: str) -> str:
    return f"/**\n * OBJETIVO: {objetivo}\n *\n{PIE}\n */\n"


def jd_resuelto(objetivo: str, solucion: str) -> str:
    return f"/**\n * OBJETIVO: {objetivo}\n *\n * SOLUCIÓN: {solucion}\n *\n{PIE}\n */\n"


def wrap(pkg: str, cls: str, javadoc: str, body: str, imports: str = "") -> str:
    imp = (imports.strip() + "\n\n") if imports.strip() else ""
    return f"package {pkg};\n\n{imp}{javadoc}public class {cls} {{\n{body}\n}}\n"


def write_pair(unit: str, base: str, objetivo: str, solucion: str, pendiente_body: str, resuelto_body: str,
                 imports: str = "", skip_resuelto: bool = False) -> None:
    pkg_p = f"ev3.ut6_pooavanzadaestructuras.{unit}.ejercicios.pendientes"
    pkg_r = f"ev3.ut6_pooavanzadaestructuras.{unit}.ejercicios.resueltos"
    dir_p = ROOT / unit / "ejercicios" / "pendientes"
    dir_r = ROOT / unit / "ejercicios" / "resueltos"
    dir_p.mkdir(parents=True, exist_ok=True)
    dir_r.mkdir(parents=True, exist_ok=True)
    pend = wrap(pkg_p, f"{base}_Pendiente", jd_pendiente(objetivo), pendiente_body, imports)
    (dir_p / f"{base}_Pendiente.java").write_text(pend, encoding="utf-8")
    if not skip_resuelto:
        res = wrap(pkg_r, f"{base}_Resuelto", jd_resuelto(objetivo, solucion), resuelto_body, imports)
        (dir_r / f"{base}_Resuelto.java").write_text(res, encoding="utf-8")


# --- u01 herencia ---
U01 = "u01herencia"

write_pair(
    U01,
    "E01_ClaseBase",
    "Define Persona con nombre (private), constructor y getNombre(). Crea Alumno que extiende Persona, "
    "anade notaMedia (double) y un metodo resumen() que devuelva nombre y nota. En main crea un Alumno "
    "y muestra su resumen.",
    "Alumno reutiliza el constructor de Persona con super(nombre) y expone notaMedia con resumen().",
    """    public static void main(String[] args) {
        // TODO: 1. Clase Persona con nombre, constructor y getNombre()
        // TODO: 2. Clase Alumno extends Persona con notaMedia y resumen()
        // TODO: 3. Instanciar un Alumno y mostrar resumen()
    }""",
    """    static class Persona {
        private final String nombre;

        Persona(String nombre) {
            this.nombre = nombre;
        }

        String getNombre() {
            return nombre;
        }
    }

    static class Alumno extends Persona {
        private final double notaMedia;

        Alumno(String nombre, double notaMedia) {
            super(nombre);
            this.notaMedia = notaMedia;
        }

        String resumen() {
            return getNombre() + " nota " + notaMedia;
        }
    }

    public static void main(String[] args) {
        Alumno alumno;

        alumno = new Alumno("Lucia", 7.5);
        System.out.println(alumno.resumen());
    }""",
)

write_pair(
    U01,
    "E02_Subclase",
    "Crea Empleado con nombre y salarioBase. Crea Desarrollador extends Empleado con lenguaje favorito. "
    "Sobrescribe salarioTotal() en Empleado devolviendo salarioBase; en Desarrollador suma un plus fijo. "
    "Muestra el salario de un empleado generico y un desarrollador.",
    "Desarrollador llama a super en el constructor y amplia salarioTotal() con un plus.",
    """    public static void main(String[] args) {
        // TODO: Empleado y Desarrollador extends Empleado
        // TODO: salarioTotal() distinto en cada clase
    }""",
    """    static class Empleado {
        private final String nombre;
        private final double salarioBase;

        Empleado(String nombre, double salarioBase) {
            this.nombre = nombre;
            this.salarioBase = salarioBase;
        }

        double salarioTotal() {
            return salarioBase;
        }

        String getNombre() {
            return nombre;
        }
    }

    static class Desarrollador extends Empleado {
        private final String lenguaje;

        Desarrollador(String nombre, double salarioBase, String lenguaje) {
            super(nombre, salarioBase);
            this.lenguaje = lenguaje;
        }

        @Override
        double salarioTotal() {
            return super.salarioTotal() + 500.0;
        }

        String getLenguaje() {
            return lenguaje;
        }
    }

    public static void main(String[] args) {
        Empleado empleado;
        Desarrollador dev;

        empleado = new Empleado("Ana", 1800.0);
        dev = new Desarrollador("Pablo", 2000.0, "Java");
        System.out.println(empleado.getNombre() + ": " + empleado.salarioTotal());
        System.out.println(dev.getNombre() + " (" + dev.getLenguaje() + "): " + dev.salarioTotal());
    }""",
)

write_pair(
    U01,
    "E03_SuperConstructor",
    "Llamar al constructor de la superclase con super(...). Crea Vehiculo con marca y modelo "
    "(private) y un metodo fichaTecnica() que devuelva un String. Crea Coche que extiende Vehiculo y "
    "anade numero de puertas; su constructor debe reutilizar el del padre con super(marca, modelo). "
    "Sobrescribe fichaTecnica() en Coche para incluir las puertas y muestra el resultado.",
    "El constructor de Coche empieza con super(marca, modelo) para inicializar la parte heredada.",
    """    public static void main(String[] args) {
        // TODO: Vehiculo con marca, modelo, constructor y fichaTecnica()
        // TODO: Coche extends Vehiculo con puertas y constructor con super(marca, modelo)
        // TODO: Sobrescribir fichaTecnica() en Coche y mostrarla en el main
    }""",
    """    static class Vehiculo {
        private final String marca;
        private final String modelo;

        Vehiculo(String marca, String modelo) {
            this.marca = marca;
            this.modelo = modelo;
        }

        String fichaTecnica() {
            return marca + " " + modelo;
        }
    }

    static class Coche extends Vehiculo {
        private final int puertas;

        Coche(String marca, String modelo, int puertas) {
            super(marca, modelo);
            this.puertas = puertas;
        }

        @Override
        String fichaTecnica() {
            return super.fichaTecnica() + " con " + puertas + " puertas";
        }
    }

    public static void main(String[] args) {
        Vehiculo vehiculo;
        Coche coche;

        vehiculo = new Vehiculo("Yamaha", "MT-07");
        coche = new Coche("Seat", "Leon", 5);
        System.out.println(vehiculo.fichaTecnica());
        System.out.println(coche.fichaTecnica());
    }""",
)

write_pair(
    U01,
    "E04_OverrideToString",
    "Crea Producto con nombre y precio. Sobrescribe toString() para devolver nombre y precio formateados. "
    "En main imprime el producto con println(producto) sin llamar a getters manualmente.",
    "println usa toString() sobrescrito.",
    """    public static void main(String[] args) {
        // TODO: Clase Producto con toString() sobrescrito
    }""",
    """    static class Producto {
        private final String nombre;
        private final double precio;

        Producto(String nombre, double precio) {
            this.nombre = nombre;
            this.precio = precio;
        }

        @Override
        public String toString() {
            return nombre + " (" + precio + " euros)";
        }
    }

    public static void main(String[] args) {
        Producto producto;

        producto = new Producto("Teclado", 29.99);
        System.out.println(producto);
    }""",
)

write_pair(
    U01,
    "E05_JerarquiaAnimal",
    "Jerarquia Animal -> Perro y Gato con hacerSonido() sobrescrito. Guarda varios en un array Animal "
    "y recorre mostrando cada sonido.",
    "Referencias Animal apuntan a Perro o Gato; el enlace dinamico elige el metodo correcto.",
    """    public static void main(String[] args) {
        // TODO: Animal, Perro, Gato y array Animal[]
    }""",
    """    static class Animal {
        private final String nombre;

        Animal(String nombre) {
            this.nombre = nombre;
        }

        String hacerSonido() {
            return nombre + ": sonido generico";
        }
    }

    static class Perro extends Animal {
        Perro(String nombre) {
            super(nombre);
        }

        @Override
        String hacerSonido() {
            return super.hacerSonido().replace("generico", "guau");
        }
    }

    static class Gato extends Animal {
        Gato(String nombre) {
            super(nombre);
        }

        @Override
        String hacerSonido() {
            return super.hacerSonido().replace("generico", "miau");
        }
    }

    public static void main(String[] args) {
        Animal[] animales;
        int indice;

        animales = new Animal[] {
            new Perro("Rex"),
            new Gato("Misi"),
            new Perro("Lola")
        };
        for (indice = 0; indice < animales.length; indice++) {
            System.out.println(animales[indice].hacerSonido());
        }
    }""",
)

write_pair(
    U01,
    "E06_ProtectedVsPrivate",
    "Cuenta con saldo protected y metodo protegido anotarMovimiento. CuentaJoven extends Cuenta y "
    "usa anotarMovimiento al depositar. Muestra que la subclase accede a protected del padre.",
    "protected permite a CuentaJoven llamar anotarMovimiento heredado.",
    """    public static void main(String[] args) {
        // TODO: Cuenta con protected y CuentaJoven extends Cuenta
    }""",
    """    static class Cuenta {
        protected double saldo;

        Cuenta(double saldoInicial) {
            this.saldo = saldoInicial;
        }

        protected void anotarMovimiento(String detalle, double cantidad) {
            saldo += cantidad;
            System.out.println(detalle + ": nuevo saldo " + saldo);
        }
    }

    static class CuentaJoven extends Cuenta {
        CuentaJoven(double saldoInicial) {
            super(saldoInicial);
        }

        void ingresarBeca(double cantidad) {
            anotarMovimiento("Beca", cantidad);
        }
    }

    public static void main(String[] args) {
        CuentaJoven cuenta;

        cuenta = new CuentaJoven(50.0);
        cuenta.ingresarBeca(75.0);
    }""",
)

write_pair(
    U01,
    "E07_CastingSeguro",
    "Array de Vehiculo con Coche y Moto. Recorre usando instanceof antes de hacer downcast a Coche "
    "para leer sus puertas; si no es Coche, muestra que no aplica.",
    "instanceof evita ClassCastException antes del cast.",
    """    public static void main(String[] args) {
        // TODO: Vehiculo[], Coche, Moto y casts seguros
    }""",
    """    static class Vehiculo {
        String modelo;

        Vehiculo(String modelo) {
            this.modelo = modelo;
        }
    }

    static class Coche extends Vehiculo {
        int puertas;

        Coche(String modelo, int puertas) {
            super(modelo);
            this.puertas = puertas;
        }
    }

    static class Moto extends Vehiculo {
        Moto(String modelo) {
            super(modelo);
        }
    }

    public static void main(String[] args) {
        Vehiculo[] garaje;
        int indice;
        Vehiculo actual;

        garaje = new Vehiculo[] { new Coche("Ibiza", 5), new Moto("Scoopy") };
        for (indice = 0; indice < garaje.length; indice++) {
            actual = garaje[indice];
            if (actual instanceof Coche coche) {
                System.out.println("Coche " + coche.modelo + " puertas " + coche.puertas);
            } else {
                System.out.println("No es coche: " + actual.modelo);
            }
        }
    }""",
)

write_pair(
    U01,
    "E08_Instanceof",
    "Metodo describir(Object o) que con instanceof distinga String, Integer y otros, devolviendo un texto. "
    "Prueba con tres objetos distintos en main.",
    "Cadena de instanceof clasifica el argumento.",
    """    static String describir(Object valor) {
        // TODO: usar instanceof para String, Integer y resto
        return "";
    }

    public static void main(String[] args) {
        // TODO: probar describir con tres objetos
    }""",
    """    static String describir(Object valor) {
        String texto;

        if (valor instanceof String cadena) {
            texto = "Cadena de longitud " + cadena.length();
        } else if (valor instanceof Integer numero) {
            texto = "Entero " + numero;
        } else {
            texto = "Tipo " + valor.getClass().getSimpleName();
        }
        return texto;
    }

    public static void main(String[] args) {
        System.out.println(describir("hola"));
        System.out.println(describir(42));
        System.out.println(describir(3.14));
    }""",
)

write_pair(
    U01,
    "E09_FinalClase",
    "Declara ConstanteMatematica como clase final con PI. Intenta conceptualmente extenderla (comentario "
    "en Pendiente); en Resuelto muestra que solo se usa composicion con otra clase Utilidades sin extends.",
    "final impide heredar; se reutiliza por composicion.",
    """    // TODO: clase final ConstanteMatematica con PI
    // TODO: clase Utilidades que usa ConstanteMatematica sin extends

    public static void main(String[] args) {
        // TODO: mostrar PI desde Utilidades
    }""",
    """    static final class ConstanteMatematica {
        static final double PI = 3.14159265;

        private ConstanteMatematica() {
        }
    }

    static class Utilidades {
        double areaCirculo(double radio) {
            return ConstanteMatematica.PI * radio * radio;
        }
    }

    public static void main(String[] args) {
        Utilidades util;
        double area;

        util = new Utilidades();
        area = util.areaCirculo(2.0);
        System.out.println("Area: " + area);
    }""",
)

write_pair(
    U01,
    "E10_RepasoHerencia",
    "Integra Persona -> Empleado -> Gerente con sueldo y equipo. Usa super, override de resumen() "
    "y un array Persona con distintos subtipos.",
    "Repaso de extends, super y polimorfismo en un solo main.",
    """    public static void main(String[] args) {
        // TODO: Persona, Empleado, Gerente y array Persona[]
    }""",
    """    static class Persona {
        protected final String nombre;

        Persona(String nombre) {
            this.nombre = nombre;
        }

        String resumen() {
            return nombre;
        }
    }

    static class Empleado extends Persona {
        protected final double sueldo;

        Empleado(String nombre, double sueldo) {
            super(nombre);
            this.sueldo = sueldo;
        }

        @Override
        String resumen() {
            return super.resumen() + " sueldo " + sueldo;
        }
    }

    static class Gerente extends Empleado {
        private final int tamEquipo;

        Gerente(String nombre, double sueldo, int tamEquipo) {
            super(nombre, sueldo);
            this.tamEquipo = tamEquipo;
        }

        @Override
        String resumen() {
            return super.resumen() + " equipo " + tamEquipo;
        }
    }

    public static void main(String[] args) {
        Persona[] plantilla;
        int indice;

        plantilla = new Persona[] {
            new Persona("Invitado"),
            new Empleado("Ana", 1600),
            new Gerente("Luis", 2400, 5)
        };
        for (indice = 0; indice < plantilla.length; indice++) {
            System.out.println(plantilla[indice].resumen());
        }
    }""",
)

print("u01: 10 pares escritos")