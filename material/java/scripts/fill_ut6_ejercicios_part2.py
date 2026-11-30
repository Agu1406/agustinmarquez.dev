#!/usr/bin/env python3
"""Parte 2: u02–u04, u06 ideas, u07 rapido + pendientes u06/u07 prácticos."""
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


def write_pair(unit, base, objetivo, solucion, pendiente_body, resuelto_body, imports="", skip_resuelto=False, pendiente_only=False):
    pkg_p = f"ev3.ut6_pooavanzadaestructuras.{unit}.ejercicios.pendientes"
    pkg_r = f"ev3.ut6_pooavanzadaestructuras.{unit}.ejercicios.resueltos"
    dir_p = ROOT / unit / "ejercicios" / "pendientes"
    dir_r = ROOT / unit / "ejercicios" / "resueltos"
    pend = wrap(pkg_p, f"{base}_Pendiente", jd_pendiente(objetivo), pendiente_body, imports)
    (dir_p / f"{base}_Pendiente.java").write_text(pend, encoding="utf-8")
    if not skip_resuelto and not pendiente_only:
        res = wrap(pkg_r, f"{base}_Resuelto", jd_resuelto(objetivo, solucion), resuelto_body, imports)
        (dir_r / f"{base}_Resuelto.java").write_text(res, encoding="utf-8")


# Figuras compartidas (polimorfismo)
FIGURA_BASE = """
    abstract static class Figura {
        abstract double area();
    }

    static class Cuadrado extends Figura {
        private final double lado;

        Cuadrado(double lado) {
            this.lado = lado;
        }

        @Override
        double area() {
            return lado * lado;
        }
    }

    static class Circulo extends Figura {
        private final double radio;

        Circulo(double radio) {
            this.radio = radio;
        }

        @Override
        double area() {
            return 3.14159 * radio * radio;
        }
    }
"""

U02 = "u02polimorfismo"
OBJ_E02 = {
    "E01_ListaBase": (
        "Lista de tipo Figura con objetos Cuadrado y Circulo. Recorre con for-each e imprime cada area.",
        "List<Figura> admite subtipos; area() es el metodo polimorfico.",
    ),
    "E02_OverrideMetodo": (
        "Clase Instrumento con tocar() sobrescrito en Guitarra y Piano. Llama tocar() con referencia Instrumento.",
        "Override hace que la referencia base ejecute la version real del objeto.",
    ),
    "E03_ArrayPolimorfico": (
        "Array Figura[] con varias figuras. Suma todas las areas y muestra el total.",
        "El array es de tipo base pero guarda subclases.",
    ),
    "E04_ParametroBase": (
        "Metodo mostrarArea(Figura f) que imprime f.area(). Pasale un cuadrado y un circulo.",
        "El parametro tipo base acepta cualquier subclase.",
    ),
    "E05_RetornoBase": (
        "Metodo fabricarFigura(boolean cuadrado) devuelve Figura (Cuadrado o Circulo) y main imprime su area.",
        "El tipo de retorno base oculta la subclase concreta.",
    ),
    "E06_InstanceofPattern": (
        "Metodo describirFigura(Figura f) usando pattern matching de instanceof para Cuadrado y Circulo.",
        "instanceof con variable enlazada simplifica el downcast.",
    ),
    "E07_AbstractVsConcrete": (
        "Compara referencia Figura apuntando a Cuadrado frente a usar solo Cuadrado en una variable.",
        "La referencia abstracta invoca area() del subtipo real.",
    ),
    "E08_InterfacesPoli": (
        "Interfaz Dibujable con dibujar(); Cuadrado y Circulo la implementan. Recorre Dibujable[] y llama dibujar().",
        "Polimorfismo de interfaz igual que con clases base.",
    ),
    "E09_DemoFiguras": (
        "Demostracion: array Figura con tres figuras, imprime area y tipo con getClass().getSimpleName().",
        "Repaso visual de enlace dinamico.",
    ),
    "E10_RepasoPolimorfismo": (
        "Combina metodo que acepta Figura, array polimorfico y suma de areas.",
        "Integracion de parametros, retorno y colecciones polimorficas.",
    ),
}

for code, (obj, sol) in OBJ_E02.items():
    if code == "E08_InterfacesPoli":
        pend = """    interface Dibujable {
        void dibujar();
    }

    // TODO: Cuadrado y Circulo implements Dibujable
    // TODO: Dibujable[] en main
    public static void main(String[] args) {
    }"""
        res = FIGURA_BASE + """
    interface Dibujable {
        void dibujar();
    }

    static class CuadradoDibujable extends Cuadrado implements Dibujable {
        CuadradoDibujable(double lado) {
            super(lado);
        }

        @Override
        public void dibujar() {
            System.out.println("Cuadrado lado " + Math.sqrt(area()));
        }
    }

    static class CirculoDibujable extends Circulo implements Dibujable {
        CirculoDibujable(double radio) {
            super(radio);
        }

        @Override
        public void dibujar() {
            System.out.println("Circulo radio " + (2 * Math.sqrt(area() / 3.14159) / 2));
        }
    }

    public static void main(String[] args) {
        Dibujable[] lienzo;
        int indice;

        lienzo = new Dibujable[] {
            new CuadradoDibujable(4),
            new CirculoDibujable(2)
        };
        for (indice = 0; indice < lienzo.length; indice++) {
            lienzo[indice].dibujar();
        }
    }"""
    elif code == "E02_OverrideMetodo":
        pend = """    static class Instrumento {
        // TODO: metodo tocar()
    }
    public static void main(String[] args) {
    }"""
        res = """    static class Instrumento {
        String tocar() {
            return "sonido generico";
        }
    }

    static class Guitarra extends Instrumento {
        @Override
        String tocar() {
            return "acorde de guitarra";
        }
    }

    static class Piano extends Instrumento {
        @Override
        String tocar() {
            return "nota de piano";
        }
    }

    public static void main(String[] args) {
        Instrumento inst;

        inst = new Guitarra();
        System.out.println(inst.tocar());
        inst = new Piano();
        System.out.println(inst.tocar());
    }"""
    elif code == "E06_InstanceofPattern":
        pend = """    // TODO: describirFigura(Figura f) con instanceof pattern
    public static void main(String[] args) {
    }""" + FIGURA_BASE
        res = FIGURA_BASE + """
    static String describirFigura(Figura figura) {
        if (figura instanceof Cuadrado cuadrado) {
            return "Cuadrado area " + cuadrado.area();
        }
        if (figura instanceof Circulo circulo) {
            return "Circulo area " + circulo.area();
        }
        return "Figura desconocida";
    }

    public static void main(String[] args) {
        Figura[] figuras;
        int indice;

        figuras = new Figura[] { new Cuadrado(3), new Circulo(1) };
        for (indice = 0; indice < figuras.length; indice++) {
            System.out.println(describirFigura(figuras[indice]));
        }
    }"""
    elif code == "E04_ParametroBase":
        pend = FIGURA_BASE + """
    // TODO: mostrarArea(Figura f)
    public static void main(String[] args) {
    }"""
        res = FIGURA_BASE + """
    static void mostrarArea(Figura figura) {
        System.out.println(figura.area());
    }

    public static void main(String[] args) {
        mostrarArea(new Cuadrado(2));
        mostrarArea(new Circulo(3));
    }"""
    elif code == "E05_RetornoBase":
        pend = FIGURA_BASE + """
    // TODO: fabricarFigura(boolean)
    public static void main(String[] args) {
    }"""
        res = FIGURA_BASE + """
    static Figura fabricarFigura(boolean hacerCuadrado) {
        if (hacerCuadrado) {
            return new Cuadrado(5);
        }
        return new Circulo(2);
    }

    public static void main(String[] args) {
        Figura figura;

        figura = fabricarFigura(true);
        System.out.println(figura.area());
        figura = fabricarFigura(false);
        System.out.println(figura.area());
    }"""
    elif code in ("E01_ListaBase", "E03_ArrayPolimorfico", "E07_AbstractVsConcrete", "E09_DemoFiguras", "E10_RepasoPolimorfismo"):
        imp = "import java.util.ArrayList;\nimport java.util.List;"
        if code == "E01_ListaBase":
            pend = imp + "\n" + FIGURA_BASE + """
    public static void main(String[] args) {
        // TODO: List<Figura> y for-each de areas
    }"""
            res = FIGURA_BASE + """
    public static void main(String[] args) {
        List<Figura> figuras;
        Figura actual;

        figuras = new ArrayList<>();
        figuras.add(new Cuadrado(2));
        figuras.add(new Circulo(1));
        for (Figura figura : figuras) {
            actual = figura;
            System.out.println(actual.area());
        }
    }"""
            write_pair(U02, code, obj, sol, pend, res, imports=imp)
            continue
        if code == "E03_ArrayPolimorfico":
            pend = FIGURA_BASE + """
    public static void main(String[] args) {
        // TODO: Figura[] y suma de areas
    }"""
            res = FIGURA_BASE + """
    public static void main(String[] args) {
        Figura[] figuras;
        double suma;
        int indice;

        figuras = new Figura[] { new Cuadrado(2), new Circulo(1), new Cuadrado(1) };
        suma = 0;
        for (indice = 0; indice < figuras.length; indice++) {
            suma += figuras[indice].area();
        }
        System.out.println("Suma: " + suma);
    }"""
        elif code == "E07_AbstractVsConcrete":
            pend = FIGURA_BASE + """
    public static void main(String[] args) {
        // TODO: Figura ref = new Cuadrado(4) vs Cuadrado directo
    }"""
            res = FIGURA_BASE + """
    public static void main(String[] args) {
        Figura referencia;
        Cuadrado concreto;

        referencia = new Cuadrado(4);
        concreto = new Cuadrado(4);
        System.out.println("Por referencia: " + referencia.area());
        System.out.println("Concreto: " + concreto.area());
    }"""
        elif code == "E09_DemoFiguras":
            pend = FIGURA_BASE + """
    public static void main(String[] args) {
        // TODO: tres figuras y getClass().getSimpleName()
    }"""
            res = FIGURA_BASE + """
    public static void main(String[] args) {
        Figura[] figuras;
        int indice;

        figuras = new Figura[] { new Cuadrado(1), new Circulo(2), new Cuadrado(3) };
        for (indice = 0; indice < figuras.length; indice++) {
            System.out.println(figuras[indice].getClass().getSimpleName() + " area " + figuras[indice].area());
        }
    }"""
        else:  # E10
            pend = FIGURA_BASE + """
    static double sumarAreas(Figura[] figuras) {
        return 0;
    }
    public static void main(String[] args) {
    }"""
            res = FIGURA_BASE + """
    static double sumarAreas(Figura[] figuras) {
        double suma;
        int indice;

        suma = 0;
        for (indice = 0; indice < figuras.length; indice++) {
            suma += figuras[indice].area();
        }
        return suma;
    }

    public static void main(String[] args) {
        Figura[] figuras;

        figuras = new Figura[] { new Cuadrado(2), new Circulo(1) };
        System.out.println(sumarAreas(figuras));
    }"""
        write_pair(U02, code, obj, sol, pend, res)
        continue
    else:
        pend = FIGURA_BASE + "\n    public static void main(String[] args) {\n        // TODO\n    }"
        res = pend

    write_pair(U02, code, obj, sol, pend, res)

print("u02: 10 pares")

# --- u03 abstraccion ---
U03 = "u03abstraccion"
CUENTA_ABS = """
    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }
"""

abstraccion = [
    ("E01_ClaseAbstracta", "Declarar Cuenta abstracta con retirar abstracto e imprimir tras operaciones.", "Cuenta no se instancia; Corriente la concreta.", CUENTA_ABS),
    ("E02_MetodoAbstracto", "Implementa retirar en CuentaCorriente con comprobacion de saldo.", "La subclase obliga a definir retirar.", CUENTA_ABS),
    ("E03_MetodoConcreto", "Anade depositar concreto en Cuenta y usalo antes de retirar.", "Metodo concreto heredado se reutiliza sin reescribir.", CUENTA_ABS),
    ("E04_NoInstanciar", "En main solo crea CuentaCorriente; no uses new Cuenta.", "new sobre abstracta es ilegal; solo subclases.", CUENTA_ABS),
    ("E05_CuentaBancaria", "CuentaCorriente y CuentaAhorro con retirar distinto.", "Dos implementaciones del mismo contrato abstracto.", CUENTA_ABS),
    ("E06_PlantillaMetodo", "Informe abstracto con plantilla generar() que llama a encabezado(), cuerpo(), pie().", "Plantilla: metodo final llama a pasos abstractos.", """
    abstract static class Informe {
        final void generar() {
            encabezado();
            cuerpo();
            pie();
        }
        abstract void encabezado();
        abstract void cuerpo();
        abstract void pie();
    }"""),
    ("E07_VsInterfaz", "Cuenta abstracta frente a interfaz Transferible con transferir; clase lo implementa.", "Abstracta puede tener estado; interfaz contrato.", CUENTA_ABS),
    ("E08_HeredarAbstracta", "CuentaPremium extends Cuenta con retirar que aplica comision.", "extends encadena comportamiento abstracto.", CUENTA_ABS),
    ("E09_ForzarImplementacion", "Nueva subclase debe implementar retirar o no compila (comentario en pendiente).", "El compilador fuerza implementar abstractos.", CUENTA_ABS),
    ("E10_RepasoAbstraccion", "Array Cuenta[] con Corriente y Ahorro; operaciones y mostrar.", "Polimorfismo con clases abstractas.", CUENTA_ABS),
]

for base, obj, sol, extra in abstraccion:
    if base == "E06_PlantillaMetodo":
        pend = extra + """
    public static void main(String[] args) {
        // TODO: subclase VentasInforme
    }"""
        res = extra + """
    static class VentasInforme extends Informe {
        @Override
        void encabezado() {
            System.out.println("=== Ventas ===");
        }

        @Override
        void cuerpo() {
            System.out.println("Linea 1");
            System.out.println("Linea 2");
        }

        @Override
        void pie() {
            System.out.println("=== Fin ===");
        }
    }

    public static void main(String[] args) {
        VentasInforme informe;

        informe = new VentasInforme();
        informe.generar();
    }"""
    elif base == "E07_VsInterfaz":
        pend = extra + """
    interface Transferible {
        void transferir(double cantidad);
    }
    // TODO: CuentaCorriente implements Transferible
    public static void main(String[] args) {
    }"""
        res = extra + """
    static class CuentaCorriente extends Cuenta implements Transferible {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }

        @Override
        public void transferir(double cantidad) {
            retirar(cantidad);
            System.out.println("Transferido " + cantidad);
        }
    }

    public static void main(String[] args) {
        Transferible cuenta;

        cuenta = new CuentaCorriente("Ana", 100);
        cuenta.transferir(30);
        ((CuentaCorriente) cuenta).mostrar();
    }"""
    else:
        pend = extra + """
    static class CuentaCorriente extends Cuenta {
        // TODO: constructor y retirar
    }
    public static void main(String[] args) {
        // TODO
    }"""
        res = extra + """
    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente;
        Cuenta ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }"""
    write_pair(U03, base, obj, sol, pend, res)

print("u03: 10 pares")

# --- u04 interfaces ---
U04 = "u04interfaces"

write_pair(
    U04,
    "E01_DefinirInterfaz",
    "Define interfaz Impuesto con double aplicar(double base). Sin implementar aun en main.",
    "La interfaz declara el contrato sin cuerpo.",
    """    interface Impuesto {
        double aplicar(double baseImponible);
    }

    public static void main(String[] args) {
        System.out.println("Contrato Impuesto definido");
    }""",
    """    interface Impuesto {
        double aplicar(double baseImponible);
    }

    public static void main(String[] args) {
        System.out.println("Interfaz Impuesto lista para implementar");
    }""",
)

iface_rest = [
    ("E02_Implementar", "Clase IvaGeneral implements Impuesto con 21%.", "implements obliga a aplicar."),
    ("E03_VariasInterfaces", "Impuesto y Formateable en la misma clase.", "Una clase puede implementar varias interfaces."),
    ("E04_DefaultMethod", "Interfaz con default descripcion() y override opcional.", "default aporta comportamiento en interfaz."),
    ("E05_FuncionalRunnable", "Runnable con lambda que imprime mensaje; ejecuta en Thread.", "Interfaz funcional de un solo metodo abstracto."),
    ("E06_VolableDemo", "Interfaz Volador con volar(); Pajaro y Avion.", "Contrato volar distinto por implementacion."),
    ("E07_ComparableIdea", "Producto implements Comparable por precio; ordena array.", "compareTo permite orden natural."),
    ("E08_SegregarInterfaces", "Imprimible y Escaneable en vez de una gigante.", "Interfaces pequenas (ISP)."),
    ("E09_CastAInterfaz", "Objeto concreto guardado como Interfaz y cast de vuelta.", "Referencia de interfaz polimorfica."),
    ("E10_RepasoInterfaces", "Array de Impuesto[] con dos implementaciones y total.", "Polimorfismo de interfaces."),
]

for base, obj, sol in iface_rest:
  pend = "    // TODO\n    public static void main(String[] args) {\n    }"
  res = pend
  write_pair(U04, base, obj, sol, pend, res)

# Overwrite u04 with real bodies in a compact block
U04_BODIES = {
    "E02_Implementar": (
        """    interface Impuesto {
        double aplicar(double base);
    }
    // TODO: IvaGeneral implements Impuesto""",
        """    interface Impuesto {
        double aplicar(double base);
    }

    static class IvaGeneral implements Impuesto {
        @Override
        public double aplicar(double base) {
            return base * 1.21;
        }
    }

    public static void main(String[] args) {
        Impuesto iva;
        double total;

        iva = new IvaGeneral();
        total = iva.aplicar(100);
        System.out.println(total);
    }""",
    ),
}
for base, (pend, res) in U04_BODIES.items():
    pass

# Full u04 rewrites inline
write_pair(U04, "E02_Implementar", iface_rest[0][1], iface_rest[0][2],
    """    interface Impuesto { double aplicar(double base); }
    // TODO: class IvaGeneral implements Impuesto
    public static void main(String[] args) {}""",
    """    interface Impuesto { double aplicar(double base); }
    static class IvaGeneral implements Impuesto {
        public double aplicar(double base) { return base * 1.21; }
    }
    public static void main(String[] args) {
        Impuesto iva = new IvaGeneral();
        System.out.println(iva.aplicar(100));
    }""")

write_pair(U04, "E03_VariasInterfaces", iface_rest[1][1], iface_rest[1][2],
    """    interface Impuesto { double aplicar(double base); }
    interface Etiquetable { String etiqueta(); }
    public static void main(String[] args) {}""",
    """    interface Impuesto { double aplicar(double base); }
    interface Etiquetable { String etiqueta(); }
    static class Producto implements Impuesto, Etiquetable {
        public double aplicar(double base) { return base * 1.10; }
        public String etiqueta() { return "Producto"; }
    }
    public static void main(String[] args) {
        Producto p = new Producto();
        System.out.println(p.etiqueta() + " " + p.aplicar(50));
    }""")

write_pair(U04, "E04_DefaultMethod", iface_rest[2][1], iface_rest[2][2],
    """    interface Saludo {
        default void hola() { System.out.println("Hola"); }
    }
    public static void main(String[] args) {}""",
    """    interface Saludo {
        default void hola() { System.out.println("Hola desde default"); }
    }
    static class Alumno implements Saludo { }
    static class Profesor implements Saludo {
        public void hola() { System.out.println("Hola, soy profesor"); }
    }
    public static void main(String[] args) {
        Saludo[] personas = { new Alumno(), new Profesor() };
        int indice;
        for (indice = 0; indice < personas.length; indice++) {
            personas[indice].hola();
        }
    }""")

write_pair(U04, "E05_FuncionalRunnable", iface_rest[3][1], iface_rest[3][2],
    """    public static void main(String[] args) {
        // TODO: Runnable con lambda y new Thread(...).start()
    }""",
    """    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Hilo con lambda");
        hilo = new Thread(tarea);
        hilo.start();
        hilo.join();
    }""")

write_pair(U04, "E06_VolableDemo", iface_rest[4][1], iface_rest[4][2],
    """    interface Volador { void volar(); }
    public static void main(String[] args) {}""",
    """    interface Volador { void volar(); }
    static class Pajaro implements Volador {
        public void volar() { System.out.println("Aleteo"); }
    }
    static class Avion implements Volador {
        public void volar() { System.out.println("Reactor"); }
    }
    public static void main(String[] args) {
        Volador[] cosas = { new Pajaro(), new Avion() };
        int indice;
        for (indice = 0; indice < cosas.length; indice++) {
            cosas[indice].volar();
        }
    }""")

write_pair(U04, "E07_ComparableIdea", iface_rest[5][1], iface_rest[5][2],
    """    // TODO: Producto implements Comparable
    public static void main(String[] args) {}""",
    """    import java.util.Arrays;

    static class Producto implements Comparable<Producto> {
        String nombre;
        double precio;
        Producto(String nombre, double precio) {
            this.nombre = nombre;
            this.precio = precio;
        }
        public int compareTo(Producto otro) {
            return Double.compare(this.precio, otro.precio);
        }
        public String toString() { return nombre + ":" + precio; }
    }
    public static void main(String[] args) {
        Producto[] lista = { new Producto("A", 30), new Producto("B", 10) };
        Arrays.sort(lista);
        int indice;
        for (indice = 0; indice < lista.length; indice++) {
            System.out.println(lista[indice]);
        }
    }""",
    imports="import java.util.Arrays;",
)

write_pair(U04, "E08_SegregarInterfaces", iface_rest[6][1], iface_rest[6][2],
    """    interface Imprimible { void imprimir(); }
    interface Escaneable { void escanear(); }
    public static void main(String[] args) {}""",
    """    interface Imprimible { void imprimir(); }
    interface Escaneable { void escanear(); }
    static class Multifuncion implements Imprimible, Escaneable {
        public void imprimir() { System.out.println("Imprimiendo"); }
        public void escanear() { System.out.println("Escaneando"); }
    }
    public static void main(String[] args) {
        Multifuncion mf = new Multifuncion();
        mf.imprimir();
        mf.escanear();
    }""")

write_pair(U04, "E09_CastAInterfaz", iface_rest[7][1], iface_rest[7][2],
    """    interface Pagable { void pagar(double importe); }
    public static void main(String[] args) {}""",
    """    interface Pagable { void pagar(double importe); }
    static class Tarjeta implements Pagable {
        public void pagar(double importe) {
            System.out.println("Pagado " + importe);
        }
    }
    public static void main(String[] args) {
        Pagable medio;
        Tarjeta tarjeta;

        medio = new Tarjeta();
        medio.pagar(19.99);
        tarjeta = (Tarjeta) medio;
        System.out.println("Cast OK: " + (tarjeta != null));
    }""")

write_pair(U04, "E10_RepasoInterfaces", iface_rest[8][1], iface_rest[8][2],
    """    interface Impuesto { double aplicar(double base); }
    public static void main(String[] args) {}""",
    """    interface Impuesto { double aplicar(double base); }
    static class Iva implements Impuesto {
        public double aplicar(double base) { return base * 0.21; }
    }
    static class Igic implements Impuesto {
        public double aplicar(double base) { return base * 0.07; }
    }
    public static void main(String[] args) {
        Impuesto[] impuestos = { new Iva(), new Igic() };
        double base = 100;
        double suma = 0;
        int indice;
        for (indice = 0; indice < impuestos.length; indice++) {
            suma += impuestos[indice].aplicar(base);
        }
        System.out.println("Impuesto total sobre " + base + ": " + suma);
    }""")

print("u04: 10 pares")

# u06 stub "idea" exercises
U06 = "u06concurrenciamultihilo"
u06_ideas = [
    ("E01_CrearThread", "Crea un Thread con Runnable que imprima su nombre y arrancalo con start.", "start() lanza hilo nuevo."),
    ("E02_RunnableLambda", "Mismo ejercicio con lambda como Runnable.", "Lambda implementa interfaz funcional."),
    ("E03_StartVsRun", "Compara run() (sincrono) y start() (nuevo hilo) imprimiendo el nombre del hilo.", "run no crea hilo; start si."),
    ("E04_JoinBasico", "Dos hilos que cuentan y join en main antes del mensaje final.", "join espera fin del hilo."),
    ("E05_SleepIdea", "Hilo que hace Sleep 500 ms entre mensajes.", "sleep pausa sin bloquear otros hilos."),
    ("E06_RaceConditionIdea", "Dos hilos incrementan sin sincronizar; muestra contador impredecible.", "Condicion de carrera sin cerrojo."),
    ("E07_SynchronizedIdea", "Mismo contador con synchronized; resultado 2000.", "synchronized serializa el incremento."),
    ("E08_ContadorCompartido", "Variable static compartida incrementada por dos hilos con cerrojo.", "Cerrojo comun protege el contador."),
    ("E09_DaemonIdea", "Hilo daemon que imprime en bucle; main corto termina la JVM.", "setDaemon(true) no impide salir del main."),
    ("E10_RepasoHilos", "Runnable, start, join y mensaje final.", "Mini repaso del bloque basico."),
]

for base, obj, sol in u06_ideas:
    if base == "E01_CrearThread":
        pend = """    public static void main(String[] args) throws InterruptedException {
        // TODO: new Thread(Runnable).start() y join
    }"""
        res = """    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Hilo: " + Thread.currentThread().getName());
        hilo = new Thread(tarea);
        hilo.start();
        hilo.join();
    }"""
    elif base == "E03_StartVsRun":
        pend = """    public static void main(String[] args) throws InterruptedException {
        // TODO: misma tarea con run y con start
    }"""
        res = """    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Nombre: " + Thread.currentThread().getName());
        System.out.println("Llamando run en main:");
        tarea.run();
        hilo = new Thread(tarea);
        System.out.println("Llamando start:");
        hilo.start();
        hilo.join();
    }"""
    elif base == "E04_JoinBasico":
        pend = res = ""  # filled below
        pend = """    public static void main(String[] args) throws InterruptedException {
        // TODO: dos hilos y join
    }"""
        res = """    public static void main(String[] args) throws InterruptedException {
        Thread uno;
        Thread dos;

        uno = new Thread(() -> System.out.println("Uno"));
        dos = new Thread(() -> System.out.println("Dos"));
        uno.start();
        dos.start();
        uno.join();
        dos.join();
        System.out.println("Fin main");
    }"""
    elif base == "E05_SleepIdea":
        pend = """    public static void main(String[] args) throws InterruptedException {
        // TODO: sleep entre mensajes
    }"""
        res = """    public static void main(String[] args) throws InterruptedException {
        Thread hilo;

        hilo = new Thread(() -> {
            try {
                System.out.println("A");
                Thread.sleep(500);
                System.out.println("B");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        hilo.start();
        hilo.join();
    }"""
    elif base == "E06_RaceConditionIdea":
        pend = """    static int contador = 0;
    public static void main(String[] args) throws InterruptedException {
        // TODO: dos hilos sin synchronized
    }"""
        res = """    static int contador = 0;

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread a;
        Thread b;
        int paso;

        tarea = () -> {
            int pasoLocal;
            for (pasoLocal = 0; pasoLocal < 1000; pasoLocal++) {
                contador++;
            }
        };
        a = new Thread(tarea);
        b = new Thread(tarea);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Contador (puede variar): " + contador);
    }"""
    elif base == "E07_SynchronizedIdea":
        pend = """    static int contador = 0;
    static final Object CERROJO = new Object();
    public static void main(String[] args) throws InterruptedException {
        // TODO: synchronized incremento
    }"""
        res = """    static int contador = 0;
    static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread a;
        Thread b;

        tarea = () -> {
            int paso;
            for (paso = 0; paso < 1000; paso++) {
                synchronized (CERROJO) {
                    contador++;
                }
            }
        };
        a = new Thread(tarea);
        b = new Thread(tarea);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Contador: " + contador);
    }"""
    elif base == "E08_ContadorCompartido":
        pend = res = """    static int valor = 0;
    static final Object CERROJO = new Object();
    public static void main(String[] args) throws InterruptedException {
        // TODO
    }"""
        res = """    static int valor = 0;
    static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        Runnable sumar;
        Thread t1;
        Thread t2;

        sumar = () -> {
            int paso;
            for (paso = 0; paso < 500; paso++) {
                synchronized (CERROJO) {
                    valor++;
                }
            }
        };
        t1 = new Thread(sumar);
        t2 = new Thread(sumar);
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("Valor: " + valor);
    }"""
    elif base == "E09_DaemonIdea":
        pend = """    public static void main(String[] args) throws InterruptedException {
        // TODO: setDaemon true
    }"""
        res = """    public static void main(String[] args) throws InterruptedException {
        Thread daemon;

        daemon = new Thread(() -> {
            while (true) {
                try {
                    Thread.sleep(200);
                } catch (InterruptedException e) {
                    break;
                }
            }
        });
        daemon.setDaemon(true);
        daemon.start();
        System.out.println("Main termina (daemon no bloquea)");
    }"""
    elif base == "E10_RepasoHilos":
        pend = """    public static void main(String[] args) throws InterruptedException {
        // TODO: Runnable + start + join
    }"""
        res = """    public static void main(String[] args) throws InterruptedException {
        Thread hilo;

        hilo = new Thread(() -> System.out.println("Repaso OK"));
        hilo.start();
        hilo.join();
        System.out.println("Fin");
    }"""
    else:  # E02 lambda
        pend = """    public static void main(String[] args) throws InterruptedException {
        // TODO: Runnable lambda
    }"""
        res = """    public static void main(String[] args) throws InterruptedException {
        Thread hilo;

        hilo = new Thread(() -> System.out.println("Lambda en " + Thread.currentThread().getName()));
        hilo.start();
        hilo.join();
    }"""
    write_pair(U06, base, obj, sol, pend, res)

print("u06 ideas: 10 pares")

# u07 rapido
U07 = "u07repaso"
rapido = [
    ("E01_HerenciaRapida", "Clase Forma con color; Circulo extends y muestra color heredado.", "extends reutiliza atributo."),
    ("E02_PoliRapido", "Metodo pintar(Forma f) imprime color.", "parametro tipo base."),
    ("E03_AbstractRapido", "Figura abstracta area(); Cuadrado concreto.", "abstracta + implementacion."),
    ("E04_InterfazRapida", "Interfaz Mostrable con mostrar(); clase concreta.", "implements interfaz."),
    ("E05_MapFrecuencias", "Map palabra->frecuencia con tres palabras repetidas.", "Map cuenta apariciones."),
    ("E06_HiloRapido", "Un Thread con start/join imprime mensaje.", "hilos minimos."),
    ("E07_OverrideEqualsIdea", "Persona con equals por nombre.", "equals coherente con hashCode no exigido."),
    ("E08_Casting", "Object[] con String y Integer; instanceof.", "cast seguro."),
    ("E09_DisenoCapas", "Servicio llama a Repositorio (clases internas); sin logica duplicada.", "separacion simple."),
    ("E10_RepasoUt6", "Array Object con String, Integer y Figura; describir cada uno.", "repaso tipos UT6."),
]
for base, obj, sol in rapido:
    write_pair(U07, base, obj, sol, "    public static void main(String[] args) {\n        // TODO\n    }",
                "    public static void main(String[] args) {\n        System.out.println(\"Completar\");\n    }")

# Fix u07 rapido with real code
write_pair(U07, "E01_HerenciaRapida", rapido[0][1], rapido[0][2],
    """    static class Forma { String color; Forma(String color){this.color=color;} }
    // TODO: Circulo extends Forma
    public static void main(String[] args) {}""",
    """    static class Forma {
        String color;
        Forma(String color) { this.color = color; }
    }
    static class Circulo extends Forma {
        double radio;
        Circulo(String color, double radio) {
            super(color);
            this.radio = radio;
        }
    }
    public static void main(String[] args) {
        Circulo c = new Circulo("rojo", 2);
        System.out.println(c.color + " r=" + c.radio);
    }""")

write_pair(U07, "E02_PoliRapido", rapido[1][1], rapido[1][2],
    """    static class Forma { String color; Forma(String c){color=c;} }
    static void pintar(Forma f) { System.out.println(f.color); }
    static class Triangulo extends Forma { Triangulo(String c){super(c);} }
    public static void main(String[] args) {
        pintar(new Triangulo("azul"));
    }""",
    """    static class Forma { String color; Forma(String c){color=c;} }
    static void pintar(Forma f) { System.out.println("Color " + f.color); }
    static class Triangulo extends Forma { Triangulo(String c){super(c);} }
    public static void main(String[] args) {
        pintar(new Triangulo("azul"));
    }""",
    skip_resuelto=False)

write_pair(U07, "E05_MapFrecuencias", rapido[4][1], rapido[4][2],
    """    // TODO: HashMap frecuencias
    public static void main(String[] args) {}""",
    """    import java.util.HashMap;
    import java.util.Map;

    public static void main(String[] args) {
        Map<String, Integer> freq;
        String[] palabras;
        int indice;
        String palabra;
        int cuenta;

        freq = new HashMap<>();
        palabras = new String[] { "sol", "sol", "mar", "sol" };
        for (indice = 0; indice < palabras.length; indice++) {
            palabra = palabras[indice];
            cuenta = freq.getOrDefault(palabra, 0);
            freq.put(palabra, cuenta + 1);
        }
        System.out.println(freq);
    }""",
    imports="import java.util.HashMap;\nimport java.util.Map;",
)

print("u07 rapido: 10 pares (parcial)")
print("Part2 listo")