#!/usr/bin/env python3
"""Esqueletos en pendientes integrados u07 E01-E11 y u06 practicos."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src" / "ev3" / "ut6_pooavanzadaestructuras"
PIE = """ * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
"""

U07_SKELETONS = {
    "E01_AnimalesPolimorfismo": (
        "import java.util.ArrayList;\nimport java.util.List;",
        """    // TODO: abstract class Animal { protected String nombre; abstract String sonido(); }
    // TODO: class Perro extends Animal
    // TODO: class Gato extends Animal

    public static void main(String[] args) {
        List<Animal> animales;
        // TODO: new ArrayList, add animales, for-each sonido()
    }""",
    ),
    "E02_FigurasAreaMayor": (
        "",
        """    // TODO: abstract class FiguraConNombre { double area(); }
    // TODO: class Rectangulo, class Circulo
    public static void main(String[] args) {
        // TODO: FiguraConNombre[], suma areas, buscar mayor
    }""",
    ),
    "E03_InterfazPagable": (
        "",
        """    // TODO: interface Pagable { double importe(); }
    // TODO: class Menu implements Pagable
    public static void main(String[] args) {
        // TODO: Pagable[] y sumar importes
    }""",
    ),
    "E04_InventarioMapa": (
        "import java.util.HashMap;\nimport java.util.Map;",
        """    public static void main(String[] args) {
        Map<String, Integer> inventario;
        // TODO: HashMap, put productos, mostrar stock
    }""",
    ),
    "E05_EmpleadosSinDuplicados": (
        "import java.util.LinkedHashSet;\nimport java.util.Set;",
        """    // TODO: class Empleado con equals/hashCode por dni
    public static void main(String[] args) {
        // TODO: Set<Empleado> sin duplicados
    }""",
    ),
    "E06_PilaDeshacer": (
        "import java.util.ArrayDeque;\nimport java.util.Deque;",
        """    public static void main(String[] args) {
        Deque<String> historial;
        // TODO: push acciones, pop para deshacer
    }""",
    ),
    "E07_OrdenarEmpleadosSalario": (
        "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;",
        """    // TODO: class Empleado implements Comparable por salario
    public static void main(String[] args) {
        // TODO: List, sort, mostrar
    }""",
    ),
    "E08_HilosContarPares": (
        "import java.util.concurrent.atomic.AtomicInteger;",
        """    public static void main(String[] args) throws InterruptedException {
        AtomicInteger pares;
        // TODO: 4 hilos cuentan pares 1..200, join, imprimir
    }""",
    ),
    "E09_ExcepcionSaldoInsuficiente": (
        "",
        """    // TODO: class SaldoInsuficienteException extends Exception
    // TODO: class Cuenta con retirar que lanza
    public static void main(String[] args) {
        // TODO: try/catch retirada
    }""",
    ),
    "E10_EnumEstadosPedido": (
        "",
        """    // TODO: enum EstadoPedido { RECIBIDO, PREPARANDO, ENVIADO }
    public static void main(String[] args) {
        // TODO: recorrer values() y mostrar
    }""",
    ),
    "E11_TiendaCarritoIntegrado": (
        "import java.util.ArrayList;\nimport java.util.List;",
        """    // TODO: class Producto, class Carrito con add y total
    public static void main(String[] args) {
        // TODO: carrito con varios productos
    }""",
    ),
}

U06_SKELETONS = {
    "E01_ContadorHilos": """    static int contador = 0;
    static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        // TODO: Runnable con 1000 incrementos synchronized
        // TODO: dos Thread, start, join, imprimir 2000
    }""",
    "E02_HiloExtendsThread": """    // TODO: class MiHilo extends Thread
    public static void main(String[] args) throws InterruptedException {
        // TODO: dos MiHilo, start, join
    }""",
    "E03_RunnableTablas": """    public static void main(String[] args) throws InterruptedException {
        // TODO: Thread con Runnable tabla del 5
    }""",
    "E04_JoinSumaParcial": """    public static void main(String[] args) throws InterruptedException {
        // TODO: dos hilos suman mitades 1..100, join, total 5050
    }""",
    "E05_SleepCuentaAtras": """    public static void main(String[] args) throws InterruptedException {
        // TODO: bucle 5..1 con sleep y mensaje Despegue
    }""",
    "E06_SynchronizedCuenta": """    // TODO: class Cuenta con depositar synchronized
    public static void main(String[] args) throws InterruptedException {
        // TODO: dos hilos depositan, join, saldo final
    }""",
    "E07_AtomicContador": """    public static void main(String[] args) throws InterruptedException {
        // TODO: AtomicInteger, dos hilos incrementan, join
    }""",
    "E08_ExecutorTareas": """    import java.util.concurrent.ExecutorService;
    import java.util.concurrent.Executors;
    import java.util.concurrent.atomic.AtomicInteger;
""",
    "E09_CallableFactorial": """    import java.util.concurrent.*;
""",
    "E10_ProductorConsumidorCola": """    import java.util.concurrent.ArrayBlockingQueue;
""",
    "E11_InterrumpirHilo": """    public static void main(String[] args) throws InterruptedException {
        // TODO: hilo con sleep, interrupt, catch InterruptedException
    }""",
}


def patch_pendiente(path: Path, body: str, imports: str = ""):
    text = path.read_text(encoding="utf-8")
    start = text.index("/**")
    end_javadoc = text.index("*/", start) + 2
    javadoc = text[start:end_javadoc]
    pkg_end = text.index(";") + 1
    pkg = text[: pkg_end + 1]
    imp = ("\n" + imports.strip() + "\n") if imports.strip() else "\n"
    cls_name = path.stem
    out = f"{pkg}{imp}\n{javadoc}\n\npublic class {cls_name} {{\n{body}\n}}\n"
    path.write_text(out, encoding="utf-8")


for base, (imp, body) in U07_SKELETONS.items():
    p = ROOT / "u07repaso" / "ejercicios" / "pendientes" / f"{base}_Pendiente.java"
    if p.exists():
        patch_pendiente(p, body, imp)

for base, body in U06_SKELETONS.items():
    p = ROOT / "u06concurrenciamultihilo" / "ejercicios" / "pendientes" / f"{base}_Pendiente.java"
    if not p.exists():
        continue
    if base == "E08_ExecutorTareas":
        full = body + """
    public static void main(String[] args) throws InterruptedException {
        // TODO: ExecutorService fixed pool 2, 3 tareas, shutdown, awaitTermination
    }"""
        patch_pendiente(p, full, "import java.util.concurrent.ExecutorService;\nimport java.util.concurrent.Executors;\nimport java.util.concurrent.atomic.AtomicInteger;")
    elif base == "E09_CallableFactorial":
        patch_pendiente(p, """    public static void main(String[] args) throws Exception {
        // TODO: Callable factorial 6 en ExecutorService
    }""", "import java.util.concurrent.Callable;\nimport java.util.concurrent.ExecutorService;\nimport java.util.concurrent.Executors;\nimport java.util.concurrent.Future;")
    elif base == "E10_ProductorConsumidorCola":
        patch_pendiente(p, """    public static void main(String[] args) throws InterruptedException {
        // TODO: ArrayBlockingQueue, productor push, consumidor pop
    }""", "import java.util.concurrent.ArrayBlockingQueue;")
    else:
        patch_pendiente(p, body)

print("pendientes integrados actualizados")