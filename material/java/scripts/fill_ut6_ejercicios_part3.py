#!/usr/bin/env python3
"""Parte 3: u02 limpio, u07 rapido resto, teoria U01 stub, pendientes u06 practicos."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src" / "ev3" / "ut6_pooavanzadaestructuras"
PIE = """ * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
"""


def jd_p(obj):
    return f"/**\n * OBJETIVO: {obj}\n *\n{PIE}\n */\n"


def jd_r(obj, sol):
    return f"/**\n * OBJETIVO: {obj}\n *\n * SOLUCIÓN: {sol}\n *\n{PIE}\n */\n"


def wr(unit, base, obj, sol, pend, res, imp=""):
    pp = f"ev3.ut6_pooavanzadaestructuras.{unit}.ejercicios.pendientes"
    pr = f"ev3.ut6_pooavanzadaestructuras.{unit}.ejercicios.resueltos"
    di = (imp + "\n\n") if imp else ""
    dp = ROOT / unit / "ejercicios" / "pendientes" / f"{base}_Pendiente.java"
    dr = ROOT / unit / "ejercicios" / "resueltos" / f"{base}_Resuelto.java"
    dp.write_text(f"package {pp};\n\n{di}{jd_p(obj)}public class {base}_Pendiente {{\n{pend}\n}}\n", encoding="utf-8")
    dr.write_text(f"package {pr};\n\n{di}{jd_r(obj, sol)}public class {base}_Resuelto {{\n{res}\n}}\n", encoding="utf-8")


FIG = """
    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }
"""

U02 = "u02polimorfismo"
wr(U02, "E01_ListaBase",
     "Lista Figura con cuadrado y circulo; imprime areas con for-each.",
     "List<Figura> admite subtipos.",
     FIG + "\n    public static void main(String[] args) {\n        // TODO: List<Figura>\n    }",
     FIG + """
    public static void main(String[] args) {
        java.util.List<Figura> figuras;
        Figura f;

        figuras = new java.util.ArrayList<>();
        figuras.add(new Cuadrado(2));
        figuras.add(new Circulo(1));
        for (Figura figura : figuras) {
            f = figura;
            System.out.println(f.area());
        }
    }""",
     imp="import java.util.ArrayList;\nimport java.util.List")

wr(U02, "E02_OverrideMetodo",
     "Instrumento con tocar(); Guitarra y Piano sobrescriben.",
     "Override enlace dinamico.",
     """    static class Instrumento { String tocar() { return "gen"; } }
    public static void main(String[] args) { }""",
     """    static class Instrumento { String tocar() { return "gen"; } }
    static class Guitarra extends Instrumento {
        String tocar() { return "guitarra"; }
    }
    static class Piano extends Instrumento {
        String tocar() { return "piano"; }
    }
    public static void main(String[] args) {
        Instrumento ref = new Guitarra();
        System.out.println(ref.tocar());
    }""")

wr(U02, "E03_ArrayPolimorfico", "Figura[] y suma de areas.", "Array polimorfico.",
     FIG + "\n    public static void main(String[] args) { // TODO suma }", 
     FIG + """
    public static void main(String[] args) {
        Figura[] figs = { new Cuadrado(2), new Circulo(1) };
        double suma = 0;
        int indice;
        for (indice = 0; indice < figs.length; indice++) {
            suma += figs[indice].area();
        }
        System.out.println(suma);
    }""")

wr(U02, "E04_ParametroBase", "mostrarArea(Figura f).", "Parametro base.",
     FIG + "\n    static void mostrarArea(Figura f) { }\n    public static void main(String[] args) { }",
     FIG + """
    static void mostrarArea(Figura f) {
        System.out.println(f.area());
    }
    public static void main(String[] args) {
        mostrarArea(new Cuadrado(3));
    }""")

wr(U02, "E05_RetornoBase", "fabricarFigura devuelve Figura.", "Retorno base.",
     FIG + "\n    static Figura fabricarFigura(boolean c) { return null; }\n    public static void main(String[] args) { }",
     FIG + """
    static Figura fabricarFigura(boolean cuadrado) {
        if (cuadrado) {
            return new Cuadrado(4);
        }
        return new Circulo(2);
    }
    public static void main(String[] args) {
        Figura f = fabricarFigura(true);
        System.out.println(f.area());
    }""")

wr(U02, "E06_InstanceofPattern", "describirFigura con pattern instanceof.", "Pattern matching.",
     FIG + "\n    public static void main(String[] args) { }",
     FIG + """
    static String describirFigura(Figura f) {
        if (f instanceof Cuadrado c) {
            return "Cuadrado " + c.area();
        }
        if (f instanceof Circulo c) {
            return "Circulo " + c.area();
        }
        return "?";
    }
    public static void main(String[] args) {
        System.out.println(describirFigura(new Cuadrado(1)));
    }""")

wr(U02, "E07_AbstractVsConcrete", "Figura ref vs Cuadrado concreto.", "Misma area.",
     FIG + "\n    public static void main(String[] args) { }",
     FIG + """
    public static void main(String[] args) {
        Figura ref = new Cuadrado(2);
        Cuadrado c = new Cuadrado(2);
        System.out.println(ref.area());
        System.out.println(c.area());
    }""")

wr(U02, "E08_InterfacesPoli", "Dibujable y polimorfismo.", "Interfaz polimorfica.",
     """    interface Dibujable { void dibujar(); }
    public static void main(String[] args) { }""",
     """    interface Dibujable { void dibujar(); }
    static class Punto implements Dibujable {
        public void dibujar() { System.out.println("."); }
    }
    static class Linea implements Dibujable {
        public void dibujar() { System.out.println("---"); }
    }
    public static void main(String[] args) {
        Dibujable[] d = { new Punto(), new Linea() };
        int indice;
        for (indice = 0; indice < d.length; indice++) {
            d[indice].dibujar();
        }
    }""")

wr(U02, "E09_DemoFiguras", "Tres figuras: nombre de clase y area.", "getClass().",
     FIG + "\n    public static void main(String[] args) { }",
     FIG + """
    public static void main(String[] args) {
        Figura[] figs = { new Cuadrado(1), new Circulo(2), new Cuadrado(3) };
        int indice;
        for (indice = 0; indice < figs.length; indice++) {
            System.out.println(figs[indice].getClass().getSimpleName() + " " + figs[indice].area());
        }
    }""")

wr(U02, "E10_RepasoPolimorfismo", "sumarAreas(Figura[]).", "Integracion.",
     FIG + "\n    static double sumarAreas(Figura[] a) { return 0; }\n    public static void main(String[] args) { }",
     FIG + """
    static double sumarAreas(Figura[] figuras) {
        double suma = 0;
        int indice;
        for (indice = 0; indice < figuras.length; indice++) {
            suma += figuras[indice].area();
        }
        return suma;
    }
    public static void main(String[] args) {
        Figura[] figs = { new Cuadrado(2), new Circulo(1) };
        System.out.println(sumarAreas(figs));
    }""")

# u07 rapido restantes
U07 = "u07repaso"
wr(U07, "E03_AbstractRapido", "Figura abstracta y Cuadrado.", "abstract + concreto",
     """    abstract static class Figura { abstract double area(); }
    public static void main(String[] args) { }""",
     """    abstract static class Figura { abstract double area(); }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    public static void main(String[] args) {
        Figura f = new Cuadrado(3);
        System.out.println(f.area());
    }""")

wr(U07, "E04_InterfazRapida", "Mostrable con mostrar().", "implements",
     """    interface Mostrable { void mostrar(); }
    public static void main(String[] args) { }""",
     """    interface Mostrable { void mostrar(); }
    static class Mensaje implements Mostrable {
        String texto;
        Mensaje(String texto) { this.texto = texto; }
        public void mostrar() { System.out.println(texto); }
    }
    public static void main(String[] args) {
        Mostrable m = new Mensaje("Hola");
        m.mostrar();
    }""")

wr(U07, "E06_HiloRapido", "Thread start/join.", "Hilo basico",
     """    public static void main(String[] args) throws InterruptedException {
        // TODO: Thread
    }""",
     """    public static void main(String[] args) throws InterruptedException {
        Thread h = new Thread(() -> System.out.println("OK"));
        h.start();
        h.join();
    }""")

wr(U07, "E07_OverrideEqualsIdea", "Persona equals por nombre.", "equals",
     """    static class Persona {
        String nombre;
        // TODO: equals
    }
    public static void main(String[] args) { }""",
     """    static class Persona {
        String nombre;
        Persona(String nombre) { this.nombre = nombre; }
        public boolean equals(Object otro) {
            if (!(otro instanceof Persona persona)) {
                return false;
            }
            return nombre.equals(persona.nombre);
        }
    }
    public static void main(String[] args) {
        Persona a = new Persona("Ana");
        Persona b = new Persona("Ana");
        System.out.println(a.equals(b));
    }""")

wr(U07, "E08_Casting", "Object[] instanceof.", "Cast seguro",
     """    public static void main(String[] args) {
        Object[] datos = { "hola", 5 };
        // TODO: instanceof
    }""",
     """    public static void main(String[] args) {
        Object[] datos = { "hola", 5 };
        int indice;
        Object valor;
        for (indice = 0; indice < datos.length; indice++) {
            valor = datos[indice];
            if (valor instanceof String cadena) {
                System.out.println("String " + cadena.length());
            } else if (valor instanceof Integer numero) {
                System.out.println("Integer " + numero);
            }
        }
    }""")

wr(U07, "E09_DisenoCapas", "Servicio usa Repositorio.", "Capas",
     """    static class Repositorio { String buscar() { return ""; } }
    public static void main(String[] args) { }""",
     """    static class Repositorio {
        String buscarId(int id) { return "dato-" + id; }
    }
    static class Servicio {
        private final Repositorio repo;
        Servicio(Repositorio repo) { this.repo = repo; }
        void mostrar(int id) {
            System.out.println(repo.buscarId(id));
        }
    }
    public static void main(String[] args) {
        Servicio s = new Servicio(new Repositorio());
        s.mostrar(1);
    }""")

wr(U07, "E10_RepasoUt6", "Object[] mixto.", "Repaso",
     """    public static void main(String[] args) { }""",
     """    public static void main(String[] args) {
        Object[] mix = { "texto", 42, new Object() };
        int indice;
        for (indice = 0; indice < mix.length; indice++) {
            System.out.println(mix[indice].getClass().getSimpleName());
        }
    }""")

# Teoria stubs
teoria_u01_herencia = ROOT / "u01herencia" / "teoria" / "U01_Herencia.java"
teoria_u01_herencia.write_text("""package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria;

/**
 * OBJETIVO: Herencia con extends, super y @Override en un ejemplo minimo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Herencia {

    static class Vehiculo {
        String marca;

        Vehiculo(String marca) {
            this.marca = marca;
        }

        String describir() {
            return marca;
        }
    }

    static class Coche extends Vehiculo {
        int puertas;

        Coche(String marca, int puertas) {
            super(marca);
            this.puertas = puertas;
        }

        @Override
        String describir() {
            return super.describir() + " puertas " + puertas;
        }
    }

    public static void main(String[] args) {
        Vehiculo ref;
        Coche coche;

        ref = new Coche("Seat", 5);
        coche = new Coche("Mini", 3);
        System.out.println(ref.describir());
        System.out.println(coche.describir());
    }
}
""", encoding="utf-8")

# Fix teoria u02-u07 plain println files
teorias = {
    "u02polimorfismo/teoria/U01_Polimorfismo.java": """package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.teoria;

/**
 * OBJETIVO: Polimorfismo: referencia de tipo base a objeto de subclase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Polimorfismo {
    abstract static class Figura { abstract double area(); }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    public static void main(String[] args) {
        Figura f = new Cuadrado(4);
        System.out.println(f.area());
    }
}
""",
    "u03abstraccion/teoria/U01_Abstraccion.java": """package ev3.ut6_pooavanzadaestructuras.u03abstraccion.teoria;

/**
 * OBJETIVO: Clase abstracta con metodo abstracto implementado en subclase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Abstraccion {
    abstract static class Animal { abstract String sonido(); }
    static class Perro extends Animal {
        String sonido() { return "guau"; }
    }
    public static void main(String[] args) {
        Animal a = new Perro();
        System.out.println(a.sonido());
    }
}
""",
    "u04interfaces/teoria/U01_Interfaces.java": """package ev3.ut6_pooavanzadaestructuras.u04interfaces.teoria;

/**
 * OBJETIVO: Interfaz y varias implementaciones polimorficas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Interfaces {
    interface Sonido { void emitir(); }
    static class Campana implements Sonido {
        public void emitir() { System.out.println("ding"); }
    }
    static class Alarma implements Sonido {
        public void emitir() { System.out.println("beep"); }
    }
    public static void main(String[] args) {
        Sonido[] cosas = { new Campana(), new Alarma() };
        int indice;
        for (indice = 0; indice < cosas.length; indice++) {
            cosas[indice].emitir();
        }
    }
}
""",
    "u06concurrenciamultihilo/teoria/U01_Concurrencia.java": """package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria;

/**
 * OBJETIVO: Crear un hilo con Runnable y esperar con join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Concurrencia {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo = new Thread(() -> System.out.println("Hilo secundario"));
        hilo.start();
        hilo.join();
        System.out.println("Main tras join");
    }
}
""",
    "u07repaso/teoria/U01_RepasoUt6.java": """package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria;

/**
 * OBJETIVO: Mini repaso: herencia + polimorfismo en una lista.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_RepasoUt6 {
    static class Forma { String nombre; Forma(String n){nombre=n;} }
    static class Circulo extends Forma { Circulo(String n){super(n);} }
    public static void main(String[] args) {
        Forma[] f = { new Circulo("c1"), new Forma("f1") };
        int indice;
        for (indice = 0; indice < f.length; indice++) {
            System.out.println(f[indice].nombre);
        }
    }
}
""",
}

for rel, content in teorias.items():
    path = ROOT
    for part in rel.split("/"):
        path = path / part
    path.write_text(content, encoding="utf-8")

# u06 pendientes avanzados (solo esqueleto con TODO detallado)
u06_pend = {
    "E02_HiloExtendsThread": "Clase HiloNombre extends Thread; dos hilos con start/join.",
    "E03_RunnableTablas": "Runnable imprime tabla del 5 en un hilo.",
    "E04_JoinSumaParcial": "Dos hilos suman mitades de 1..100; join y total.",
    "E05_SleepCuentaAtras": "Cuenta atras con sleep entre numeros.",
    "E06_SynchronizedCuenta": "Cuenta con depositar sincronizado; dos hilos.",
    "E07_AtomicContador": "AtomicInteger incrementado por dos hilos.",
    "E08_ExecutorTareas": "ExecutorService ejecuta 3 tareas.",
    "E09_CallableFactorial": "Callable calcula factorial en hilo.",
    "E10_ProductorConsumidorCola": "Cola bloqueante productor/consumidor.",
    "E11_InterrumpirHilo": "interrupt en hilo durmiente.",
}
for base, obj in u06_pend.items():
    path = ROOT / "u06concurrenciamultihilo" / "ejercicios" / "pendientes" / f"{base}_Pendiente.java"
    old = path.read_text(encoding="utf-8")
    if "// TODO" in old and "TODO:" not in old:
        body = old.split("public class")[1]
        pkg = old.split("public class")[0]
        pkg = pkg.replace("OBJETIVO:", "OBJETIVO: " + obj if obj not in pkg else "")
        new_body = """    public static void main(String[] args) throws InterruptedException {
        // TODO: ver enunciado en OBJETIVO del JavaDoc
    }"""
        cls = f"{base}_Pendiente"
        path.write_text(
            f"package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.pendientes;\n\n"
            + jd_p(obj)
            + f"public class {cls} {{\n{new_body}\n}}\n",
            encoding="utf-8",
        )

print("part3 ok")