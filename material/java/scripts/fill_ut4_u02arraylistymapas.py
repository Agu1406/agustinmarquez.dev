#!/usr/bin/env python3
"""Genera E01-E120 Pendiente/Resuelto en u02arraylistymapas."""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ROOT = (
    Path(__file__).resolve().parents[1]
    / "src/ev2/ut4_colecciones/u02arraylistymapas/ejercicios"
)
PKG = "ev2.ut4_colecciones.u02arraylistymapas.ejercicios"
SINCE = "30/11/2026"

PIE = f""" * @author Agustin. A. Marquez. Pina
 * @since {SINCE}
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */"""

REMAP_OLD = {
    "E01_ArrayListBasico": 1,
    "E02_ArrayListConFuncion": 6,
    "E03_ArrayListBuscarMayor": 15,
    "E04_ArrayListEliminar": 12,
    "E05_ArrayListParesImpares": 16,
    "E06_ArrayListInsertarPosicion": 11,
    "E07_ArrayListActualizarElemento": 13,
    "E08_ArrayListSumarElementos": 14,
    "E09_ArrayListFiltrarMayores": 17,
    "E10_ArrayListEliminarDuplicados": 18,
    "E11_HashMapBasico": 51,
    "E12_HashMapGetYContainsKey": 54,
    "E13_HashMapRecorrerEntrySet": 58,
    "E14_HashMapSumarValues": 57,
    "E15_HashMapRemove": 56,
    "E16_HashMapActualizarPut": 55,
    "E17_HashMapContarAprobados": 59,
    "E18_HashMapClaveConMayorNota": 60,
}


def wrap_lines(prefix: str, text: str, width: int = 96) -> str:
    words = text.split()
    lines: list[str] = []
    current = f" * {prefix}: "
    for word in words:
        trial = current + (" " if not current.endswith(": ") else "") + word
        if len(trial) > width and not current.endswith(": "):
            lines.append(current.rstrip())
            current = " * " + word
        else:
            current = trial
    lines.append(current.rstrip())
    return "\n".join(lines)


def parse_existing(old_base: str) -> dict:
    path = ROOT / "resueltos" / f"{old_base}_Resuelto.java"
    repo = Path(__file__).resolve().parents[2]
    rel = Path(
        "material/java/src/ev2/ut4_colecciones/u02arraylistymapas/ejercicios/resueltos"
    ) / f"{old_base}_Resuelto.java"
    if path.is_file():
        text = path.read_text(encoding="utf-8")
    else:
        text = subprocess.check_output(
            ["git", "-C", str(repo), "show", f"HEAD:{rel.as_posix()}"],
            text=True,
            encoding="utf-8",
        )
    name = old_base.split("_", 1)[1]
    doc = re.search(r"/\*\*(.*?)\*/", text, re.S)
    block = doc.group(1) if doc else ""
    obj_m = re.search(r"OBJETIVO:\s*(.*?)(?=\n\s*\*|\n\s*SOLUCI)", block, re.S)
    sol_m = re.search(r"SOLUCIÓN:\s*(.*?)(?=\n\s*\* @)", block, re.S)

    def flatten(raw: str) -> str:
        out: list[str] = []
        for line in raw.strip().splitlines():
            line = line.strip().lstrip("*").strip()
            if line:
                out.append(line)
        return " ".join(out)

    imports = re.findall(r"^import ([^;]+);", text, re.M)
    cls_m = re.search(r"public class \w+ \{(.*)\}\s*$", text.strip(), re.S)
    inner = cls_m.group(1).strip() if cls_m else ""
    main_m = re.search(r"(public static void main\(String\[] args\) \{.*\})", inner, re.S)
    methods = inner[: main_m.start()].strip() if main_m else ""
    body = main_m.group(1) if main_m else ""
    return dict(
        nombre=name,
        obj=flatten(obj_m.group(1)) if obj_m else "",
        sol=flatten(sol_m.group(1)) if sol_m else "",
        imports=imports,
        methods=methods,
        body=body,
    )


def spec(
    n: int,
    nombre: str,
    obj: str,
    sol: str,
    imports: list[str],
    methods: str,
    main_inner: str,
) -> dict:
    return dict(
        n=n,
        nombre=nombre,
        obj=obj,
        sol=sol,
        imports=imports,
        methods=methods,
        body="public static void main(String[] args) {\n"
        + "\n".join("        " + ln if ln.strip() else "" for ln in main_inner.strip().split("\n"))
        + "\n    }",
    )


def build_manual_specs() -> list[dict]:
    """Ejercicios nuevos (no migrados)."""
    return [
        spec(
            2,
            "ArrayListDeTextos",
            "Crea un ArrayList de String con Madrid, Valencia y Bilbao. Muestralos con un for-each.",
            "add anade cada ciudad. El for-each imprime una por linea.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<String> ciudades = new ArrayList<>();
        ciudades.add("Madrid");
        ciudades.add("Valencia");
        ciudades.add("Bilbao");
        for (String ciudad : ciudades) {
            System.out.println(ciudad);
        }""",
        ),
        spec(
            3,
            "ArrayListVacia",
            "Crea un ArrayList de Integer vacio, comprueba isEmpty y size, anade 5 y vuelve a mostrar size.",
            "Al crear la lista isEmpty es true y size es 0. Tras add(5) size pasa a 1.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<Integer> numeros = new ArrayList<>();
        System.out.println("Vacia: " + numeros.isEmpty());
        System.out.println("Tamano: " + numeros.size());
        numeros.add(5);
        System.out.println("Tamano tras anadir: " + numeros.size());""",
        ),
        spec(
            4,
            "ArrayListPrimerUltimo",
            "Anade 10, 20 y 30 a un ArrayList de Integer. Imprime el primero con get(0) y el ultimo con get(size()-1).",
            "get accede por indice. El ultimo indice es size() menos uno.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<Integer> valores = new ArrayList<>();
        int ultimoIndice;
        valores.add(10);
        valores.add(20);
        valores.add(30);
        ultimoIndice = valores.size() - 1;
        System.out.println("Primero: " + valores.get(0));
        System.out.println("Ultimo: " + valores.get(ultimoIndice));""",
        ),
        spec(
            5,
            "ArrayListClear",
            "Rellena un ArrayList con tres textos, muestra size, llama a clear y comprueba que queda vacia.",
            "clear elimina todos los elementos pero la lista sigue existiendo con size 0.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<String> palabras = new ArrayList<>();
        palabras.add("hola");
        palabras.add("mundo");
        palabras.add("java");
        System.out.println("Antes: " + palabras.size());
        palabras.clear();
        System.out.println("Despues: " + palabras.size());""",
        ),
        spec(
            7,
            "ArrayListContains",
            "Crea una lista con perro, gato y loro. Pregunta con contains si hay gato y si hay pez.",
            "contains devuelve true solo si el valor coincide exactamente.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<String> mascotas = new ArrayList<>();
        mascotas.add("perro");
        mascotas.add("gato");
        mascotas.add("loro");
        System.out.println("Hay gato: " + mascotas.contains("gato"));
        System.out.println("Hay pez: " + mascotas.contains("pez"));""",
        ),
        spec(
            8,
            "ArrayListIndexOf",
            "Con la lista rojo, azul, verde, azul muestra indexOf de azul y lastIndexOf de azul.",
            "indexOf devuelve la primera posicion. lastIndexOf la ultima aparicion.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<String> colores = new ArrayList<>();
        colores.add("rojo");
        colores.add("azul");
        colores.add("verde");
        colores.add("azul");
        System.out.println("Primera azul: " + colores.indexOf("azul"));
        System.out.println("Ultima azul: " + colores.lastIndexOf("azul"));""",
        ),
        spec(
            9,
            "ArrayListSet",
            "Lista con A, B y C. Sustituye la posicion 1 por Z con set y muestra la lista con for por indice.",
            "set reemplaza sin cambiar size. El for muestra A, Z y C.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<String> letras = new ArrayList<>();
        int posicion;
        letras.add("A");
        letras.add("B");
        letras.add("C");
        letras.set(1, "Z");
        for (posicion = 0; posicion < letras.size(); posicion++) {
            System.out.println(letras.get(posicion));
        }""",
        ),
        spec(
            10,
            "ArrayListToString",
            "Rellena un ArrayList de Integer con 2, 4 y 6. Imprime la lista con println directo.",
            "ArrayList implementa toString y muestra el contenido entre corchetes.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<Integer> pares = new ArrayList<>();
        pares.add(2);
        pares.add(4);
        pares.add(6);
        System.out.println(pares);""",
        ),
        spec(
            19,
            "ArrayListRemovePorValor",
            "Lista 1,2,3,2. Elimina el primer 2 con remove(Integer) y muestra la lista.",
            "remove con objeto quita la primera coincidencia. Quedan 1, 3 y 2.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<Integer> datos = new ArrayList<>();
        datos.add(1);
        datos.add(2);
        datos.add(3);
        datos.add(2);
        datos.remove(Integer.valueOf(2));
        System.out.println(datos);""",
        ),
        spec(
            20,
            "ArrayListSubList",
            "Lista A,B,C,D,E. Crea subList del indice 1 al 4 exclusive y muestrala.",
            "subList devuelve una vista con B, C y D.",
            ["java.util.ArrayList"],
            "",
            """ArrayList<String> letras = new ArrayList<>();
        letras.add("A");
        letras.add("B");
        letras.add("C");
        letras.add("D");
        letras.add("E");
        System.out.println(letras.subList(1, 4));""",
        ),
    ]


COCHE = """
    static class Coche {
        private final String marca;
        private final String modelo;
        private final double precio;

        Coche(String marca, String modelo, double precio) {
            this.marca = marca;
            this.modelo = modelo;
            this.precio = precio;
        }

        String ficha() {
            return marca + " " + modelo + " - " + precio + " EUR";
        }

        double getPrecio() {
            return precio;
        }
    }
""".strip("\n")


def load_block_specs() -> list[dict]:
    from fill_ut4_u02arraylistymapas_blocks import BLOCK_SPECS

    return list(BLOCK_SPECS)


def render_file(e: dict, resuelto: bool) -> str:
    sub = "resueltos" if resuelto else "pendientes"
    nn = f"{e['n']:02d}"
    clase = f"E{nn}_{e['nombre']}_{'Resuelto' if resuelto else 'Pendiente'}"
    lines = [f"package {PKG}.{sub};", ""]
    if e.get("imports"):
        for imp in sorted(set(e["imports"])):
            lines.append(f"import {imp};")
        lines.append("")
    lines.append("/**")
    lines.append(wrap_lines("OBJETIVO", e["obj"]))
    if resuelto:
        lines.append(" *")
        lines.append(wrap_lines("SOLUCIÓN", e["sol"]))
    lines.append(" *")
    lines.append(PIE)
    lines.append(f"public class {clase} {{")
    lines.append("")
    if resuelto:
        if e.get("methods"):
            for mline in e["methods"].splitlines():
                lines.append("    " + mline if mline.strip() else "")
            lines.append("")
        for mline in e["body"].splitlines():
            lines.append("    " + mline if mline.strip() else mline)
    else:
        lines.append("    public static void main(String[] args) {")
        lines.append("        // TODO")
        lines.append("    }")
    lines.append("}")
    lines.append("")
    return "\n".join(lines)


def main() -> None:
    all_specs: dict[int, dict] = {}
    for old, num in REMAP_OLD.items():
        data = parse_existing(old)
        data["n"] = num
        all_specs[num] = data
    for item in build_manual_specs() + load_block_specs():
        all_specs[item["n"]] = item

    missing = [n for n in range(1, 121) if n not in all_specs]
    if missing:
        print("Faltan numeros:", missing, file=sys.stderr)
        sys.exit(1)

    for sub in ("pendientes", "resueltos"):
        folder = ROOT / sub
        for f in folder.glob("E*.java"):
            f.unlink()

    for n in range(1, 121):
        e = all_specs[n]
        nn = f"{n:02d}"
        base = f"E{nn}_{e['nombre']}"
        (ROOT / "pendientes" / f"{base}_Pendiente.java").write_text(
            render_file(e, False), encoding="utf-8", newline="\n"
        )
        (ROOT / "resueltos" / f"{base}_Resuelto.java").write_text(
            render_file(e, True), encoding="utf-8", newline="\n"
        )

    print("P", len(list((ROOT / "pendientes").glob("E*.java"))))
    print("R", len(list((ROOT / "resueltos").glob("E*.java"))))


if __name__ == "__main__":
    main()