import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function pair(sub, name, objetivo, solucion, body) {
  const base = `src/ev3/ut6_pooavanzadaestructuras/${sub}`;
  const pkg = `ev3.ut6_pooavanzadaestructuras.${sub}`;
  write(
    `${base}/ejercicios/pendientes/${name}_Pendiente.java`,
    `package ${pkg}.ejercicios.pendientes;

/**
 * OBJETIVO: ${objetivo}
 *
${pie}
 */
public class ${name}_Pendiente {
    public static void main(String[] args) {
        // TODO
    }
}
`,
  );
  write(
    `${base}/ejercicios/resueltos/${name}_Resuelto.java`,
    `package ${pkg}.ejercicios.resueltos;

/**
 * OBJETIVO: ${objetivo}
 *
 * SOLUCIÓN: ${solucion}
 *
${pie}
 */
public class ${name}_Resuelto {
${body}
}
`,
  );
}

write(
  "src/ev3/ut6_pooavanzadaestructuras/u01herencia/teoria/U01_Herencia.java",
  `package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria;

/**
 * OBJETIVO: Herencia con extends — reutilizar y especializar.
 *
 * Animal es la base; Perro redefine describir().
 *
${pie}
 */
public class U01_Herencia {
    public static void main(String[] args) {
        Animal generico = new Animal("criatura");
        Perro rex = new Perro("Rex");
        System.out.println(generico.describir());
        System.out.println(rex.describir());
    }

    static class Animal {
        protected final String nombre;

        Animal(String nombre) {
            this.nombre = nombre;
        }

        String describir() {
            return "Animal: " + nombre;
        }
    }

    static class Perro extends Animal {
        Perro(String nombre) {
            super(nombre);
        }

        @Override
        String describir() {
            return "Perro: " + nombre;
        }
    }
}
`,
);

pair(
  "u01herencia",
  "E01_ClaseBase",
  "Define una clase base Vehiculo con marca y toString.",
  "Clase Vehiculo y println.",
  `    public static void main(String[] args) {
        Vehiculo coche = new Vehiculo("Seat");
        System.out.println(coche);
    }

    static class Vehiculo {
        private final String marca;
        Vehiculo(String marca) { this.marca = marca; }
        @Override public String toString() { return "Vehiculo " + marca; }
    }`,
);
pair(
  "u01herencia",
  "E02_Subclase",
  "Crea Coche que extends Vehiculo y anade puertas.",
  "Subclase con super y campo extra.",
  `    public static void main(String[] args) {
        Coche utilitario = new Coche("Renault", 5);
        System.out.println(utilitario);
    }

    static class Vehiculo {
        protected final String marca;
        Vehiculo(String marca) { this.marca = marca; }
    }

    static class Coche extends Vehiculo {
        private final int puertas;
        Coche(String marca, int puertas) {
            super(marca);
            this.puertas = puertas;
        }
        @Override public String toString() {
            return marca + " puertas=" + puertas;
        }
    }`,
);
pair(
  "u01herencia",
  "E03_SuperConstructor",
  "Obliga a llamar super(...) en la subclase.",
  "Empleado -> Programador con super(nombre).",
  `    public static void main(String[] args) {
        Programador ana = new Programador("Ana", "Java");
        System.out.println(ana.resumen());
    }

    static class Empleado {
        protected final String nombre;
        Empleado(String nombre) { this.nombre = nombre; }
    }

    static class Programador extends Empleado {
        private final String lenguaje;
        Programador(String nombre, String lenguaje) {
            super(nombre);
            this.lenguaje = lenguaje;
        }
        String resumen() { return nombre + " codea " + lenguaje; }
    }`,
);
pair(
  "u01herencia",
  "E04_OverrideToString",
  "Sobrescribe toString en la subclase.",
  "@Override toString en Gato.",
  `    public static void main(String[] args) {
        System.out.println(new Gato("Misu"));
    }

    static class Animal {
        protected final String nombre;
        Animal(String nombre) { this.nombre = nombre; }
        @Override public String toString() { return "Animal " + nombre; }
    }

    static class Gato extends Animal {
        Gato(String nombre) { super(nombre); }
        @Override public String toString() { return "Gato " + nombre; }
    }`,
);
pair(
  "u01herencia",
  "E05_JerarquiaAnimal",
  "Jerarquia Animal <- Perro y Gato; imprime ambos.",
  "Dos subclases y un bucle for-each.",
  `    public static void main(String[] args) {
        Animal[] animales = { new Perro("Rex"), new Gato("Misu") };
        for (Animal animal : animales) {
            System.out.println(animal.sonido());
        }
    }

    static class Animal {
        String sonido() { return "..."; }
    }
    static class Perro extends Animal {
        private final String nombre;
        Perro(String nombre) { this.nombre = nombre; }
        @Override String sonido() { return nombre + ": guau"; }
    }
    static class Gato extends Animal {
        private final String nombre;
        Gato(String nombre) { this.nombre = nombre; }
        @Override String sonido() { return nombre + ": miau"; }
    }`,
);
pair(
  "u01herencia",
  "E06_ProtectedVsPrivate",
  "Muestra que protected es visible en la subclase y private no.",
  "Campo protected usado en metodo de subclase.",
  `    public static void main(String[] args) {
        Hija hija = new Hija();
        System.out.println(hija.leerProtegido());
    }

    static class Padre {
        protected String visible = "ok";
        private String oculto = "secret";
        String getOculto() { return oculto; }
    }

    static class Hija extends Padre {
        String leerProtegido() {
            return visible + " / " + getOculto();
        }
    }`,
);
pair(
  "u01herencia",
  "E07_CastingSeguro",
  "Haz cast de Animal a Perro solo tras instanceof.",
  "if (animal instanceof Perro).",
  `    public static void main(String[] args) {
        Animal animal = new Perro();
        if (animal instanceof Perro) {
            Perro perro = (Perro) animal;
            perro.ladrar();
        }
    }

    static class Animal {}
    static class Perro extends Animal {
        void ladrar() { System.out.println("guau"); }
    }`,
);
pair(
  "u01herencia",
  "E08_Instanceof",
  "Clasifica objetos con instanceof.",
  "if/else con instanceof.",
  `    public static void main(String[] args) {
        Object dato = "hola";
        if (dato instanceof String) {
            System.out.println("es String longitud=" + ((String) dato).length());
        }
    }`,
);
pair(
  "u01herencia",
  "E09_FinalClase",
  "Documenta con codigo que una clase final no se puede extender (comentario + demo).",
  "Clase final Util e instancia.",
  `    public static void main(String[] args) {
        Util util = new Util();
        System.out.println(util.ayuda());
        // No compilaría: class Otra extends Util {}
    }

    static final class Util {
        String ayuda() { return "clase final"; }
    }`,
);
pair(
  "u01herencia",
  "E10_RepasoHerencia",
  "Repaso: base, subclase, override y instanceof.",
  "Mini jerarquia Figura/Circulo.",
  `    public static void main(String[] args) {
        Figura figura = new Circulo(2);
        System.out.println(figura.area());
        if (figura instanceof Circulo) {
            System.out.println("es circulo");
        }
    }

    static class Figura {
        double area() { return 0; }
    }

    static class Circulo extends Figura {
        private final double radio;
        Circulo(double radio) { this.radio = radio; }
        @Override double area() { return Math.PI * radio * radio; }
    }`,
);

console.log("OK herencia enrich");
