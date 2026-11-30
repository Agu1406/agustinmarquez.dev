# Bloques E21-E120 (excepto numeros cubiertos por migracion en fill_ut4_u02arraylistymapas.py)

COCHE = """
    static class Coche {
        private final String marca;
        private final double precio;

        Coche(String marca, double precio) {
            this.marca = marca;
            this.precio = precio;
        }

        String getMarca() {
            return marca;
        }

        double getPrecio() {
            return precio;
        }

        @Override
        public String toString() {
            return marca + " - " + precio + " EUR";
        }
    }
""".strip()


def _spec(n, nombre, obj, sol, imports, methods, main_inner):
    body = "public static void main(String[] args) {\n" + "\n".join(
        "        " + ln if ln.strip() else "" for ln in main_inner.strip().split("\n")
    ) + "\n    }"
    return dict(
        n=n,
        nombre=nombre,
        obj=obj,
        sol=sol,
        imports=imports,
        methods=methods,
        body=body,
    )


BLOCK_SPECS: list[dict] = []

# U03 E21-E30 Recorridos
BLOCK_SPECS += [
    _spec(
        21,
        "ArrayListRecorridoIndice",
        "Lista 5,8,3. Recorre con for por indice e imprime posicion y valor.",
        "El for usa posicion de 0 a size()-1 y get.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<Integer> nums = new ArrayList<>();
        int posicion;
        nums.add(5);
        nums.add(8);
        nums.add(3);
        for (posicion = 0; posicion < nums.size(); posicion++) {
            System.out.println(posicion + " -> " + nums.get(posicion));
        }""",
    ),
    _spec(
        22,
        "ArrayListForEach",
        "Lista java, sql, html. Recorrela con for-each e imprime cada lenguaje.",
        "for-each no necesita indice; la variable recorre cada elemento.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<String> langs = new ArrayList<>();
        langs.add("java");
        langs.add("sql");
        langs.add("html");
        for (String lang : langs) {
            System.out.println(lang);
        }""",
    ),
    _spec(
        23,
        "ArrayListWhile",
        "Lista 1,2,3. Recorre con while y un contador de posicion hasta size.",
        "while permite avanzar posicion manualmente.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<Integer> datos = new ArrayList<>();
        int posicion;
        datos.add(1);
        datos.add(2);
        datos.add(3);
        posicion = 0;
        while (posicion < datos.size()) {
            System.out.println(datos.get(posicion));
            posicion++;
        }""",
    ),
    _spec(
        24,
        "ArrayListBuscarMenor",
        "Lista 14,7,23,5. Recorre y muestra el menor valor.",
        "Inicializa menor con el primero y compara con el resto.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<Integer> valores = new ArrayList<>();
        int posicion;
        int menor;
        valores.add(14);
        valores.add(7);
        valores.add(23);
        valores.add(5);
        menor = valores.get(0);
        for (posicion = 1; posicion < valores.size(); posicion++) {
            if (valores.get(posicion) < menor) {
                menor = valores.get(posicion);
            }
        }
        System.out.println("Menor: " + menor);""",
    ),
    _spec(
        25,
        "ArrayListContarPositivos",
        "Lista -2,4,0,7,-1. Cuenta cuantos valores son mayores que cero.",
        "Un contador sube solo cuando get devuelve un positivo.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<Integer> nums = new ArrayList<>();
        int posicion;
        int contador;
        nums.add(-2);
        nums.add(4);
        nums.add(0);
        nums.add(7);
        nums.add(-1);
        contador = 0;
        for (posicion = 0; posicion < nums.size(); posicion++) {
            if (nums.get(posicion) > 0) {
                contador++;
            }
        }
        System.out.println("Positivos: " + contador);""",
    ),
    _spec(
        26,
        "ArrayListImprimirInvertido",
        "Lista A,B,C. Imprime del ultimo indice al 0.",
        "El for desciende desde size()-1 hasta 0.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<String> letras = new ArrayList<>();
        int posicion;
        letras.add("A");
        letras.add("B");
        letras.add("C");
        for (posicion = letras.size() - 1; posicion >= 0; posicion--) {
            System.out.println(letras.get(posicion));
        }""",
    ),
    _spec(
        27,
        "ArrayListMedia",
        "Lista notas 6,8,5,9. Calcula la media como double.",
        "Suma con for y divide entre size().",
        ["java.util.ArrayList"],
        "",
        """ArrayList<Integer> notas = new ArrayList<>();
        int posicion;
        int suma;
        double media;
        notas.add(6);
        notas.add(8);
        notas.add(5);
        notas.add(9);
        suma = 0;
        for (posicion = 0; posicion < notas.size(); posicion++) {
            suma += notas.get(posicion);
        }
        media = (double) suma / notas.size();
        System.out.println("Media: " + media);""",
    ),
    _spec(
        28,
        "ArrayListListaAString",
        "Lista rojo,verde. Concatena en un String separado por comas con for-each.",
        "StringBuilder evita muchos + en cadena.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<String> colores = new ArrayList<>();
        StringBuilder texto;
        colores.add("rojo");
        colores.add("verde");
        texto = new StringBuilder();
        for (String color : colores) {
            if (texto.length() > 0) {
                texto.append(", ");
            }
            texto.append(color);
        }
        System.out.println(texto);""",
    ),
    _spec(
        29,
        "ArrayListIterator",
        "Lista 10,20,30. Recorre con Iterator de la coleccion e imprime cada valor.",
        "iterator() devuelve un recorrido sin indice.",
        ["java.util.ArrayList", "java.util.Iterator"],
        "",
        """ArrayList<Integer> valores = new ArrayList<>();
        Iterator<Integer> recorrido;
        valores.add(10);
        valores.add(20);
        valores.add(30);
        recorrido = valores.iterator();
        while (recorrido.hasNext()) {
            System.out.println(recorrido.next());
        }""",
    ),
    _spec(
        30,
        "ArrayListListIterator",
        "Lista uno,dos,tres. Usa listIterator para imprimir hacia adelante y luego hacia atras.",
        "ListIterator permite previous() tras llegar al final.",
        ["java.util.ArrayList", "java.util.ListIterator"],
        "",
        """ArrayList<String> palabras = new ArrayList<>();
        ListIterator<String> recorrido;
        palabras.add("uno");
        palabras.add("dos");
        palabras.add("tres");
        recorrido = palabras.listIterator();
        while (recorrido.hasNext()) {
            System.out.println(recorrido.next());
        }
        while (recorrido.hasPrevious()) {
            System.out.println(recorrido.previous());
        }""",
    ),
]

# U04 E31-E40 Coches
_coche_stock = """ArrayList<Coche> stock = new ArrayList<>();
        stock.add(new Coche("Seat", 12000));
        stock.add(new Coche("Toyota", 22000));
        stock.add(new Coche("Renault", 11000));"""

BLOCK_SPECS += [
    _spec(
        31,
        "CochesCrearStock",
        "Crea ArrayList de Coche con dos marcas y precios. Imprime cada toString.",
        "Cada add guarda un objeto completo en la lista.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock
        + """
        for (Coche coche : stock) {
            System.out.println(coche);
        }""",
    ),
    _spec(
        32,
        "CochesContar",
        "Con tres coches en stock muestra cuantos hay con size.",
        "size cuenta objetos igual que con tipos primitivos en lista.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock + """
        System.out.println("Unidades: " + stock.size());""",
    ),
    _spec(
        33,
        "CochesPrimerCoche",
        "Stock de tres coches. Imprime solo el primero con get(0).",
        "get(0) devuelve referencia al primer Coche.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock + """
        System.out.println(stock.get(0));""",
    ),
    _spec(
        34,
        "CochesPrecioMaximo",
        "Recorre stock de coches y muestra el precio mas alto.",
        "Comparar getPrecio() de cada elemento.",
        ["java.util.ArrayList"],
        COCHE,
        """ArrayList<Coche> stock = new ArrayList<>();
        int posicion;
        double maximo;
        stock.add(new Coche("Seat", 12000));
        stock.add(new Coche("Toyota", 22000));
        stock.add(new Coche("Renault", 11000));
        maximo = stock.get(0).getPrecio();
        for (posicion = 1; posicion < stock.size(); posicion++) {
            if (stock.get(posicion).getPrecio() > maximo) {
                maximo = stock.get(posicion).getPrecio();
            }
        }
        System.out.println("Precio maximo: " + maximo);""",
    ),
    _spec(
        35,
        "CochesFiltrarMarca",
        "Stock con Seat y Toyota. Crea otra lista solo con Seat.",
        "add a la nueva lista cuando getMarca coincide.",
        ["java.util.ArrayList"],
        COCHE,
        """ArrayList<Coche> stock = new ArrayList<>();
        ArrayList<Coche> soloSeat;
        soloSeat = new ArrayList<>();
        stock.add(new Coche("Seat", 12000));
        stock.add(new Coche("Toyota", 22000));
        stock.add(new Coche("Seat", 15000));
        for (Coche coche : stock) {
            if ("Seat".equals(coche.getMarca())) {
                soloSeat.add(coche);
            }
        }
        System.out.println("Seat en stock: " + soloSeat.size());""",
    ),
    _spec(
        36,
        "CochesSumarPrecios",
        "Suma los precios de todos los coches del stock.",
        "Acumular getPrecio() en un double.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock
        + """
        double suma;
        suma = 0;
        for (Coche coche : stock) {
            suma += coche.getPrecio();
        }
        System.out.println("Total: " + suma);""",
    ),
    _spec(
        37,
        "CochesEliminarBarato",
        "Elimina del stock el coche con precio 11000 usando remove.",
        "remove con objeto quita esa referencia de la lista.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock
        + """
        Coche barato;
        barato = stock.get(2);
        stock.remove(barato);
        System.out.println(stock);""",
    ),
    _spec(
        38,
        "CochesBuscarMarca",
        "Comprueba con contains si hay un Coche igual al primero del stock.",
        "contains usa equals del objeto Coche implicito por referencia.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock
        + """
        Coche referencia;
        referencia = stock.get(0);
        System.out.println(stock.contains(referencia));""",
    ),
    _spec(
        39,
        "CochesOrdenarPrecio",
        "Ordena el stock por precio ascendente con Collections.sort y un Comparator.",
        "sort reordena la lista in situ.",
        ["java.util.ArrayList", "java.util.Collections", "java.util.Comparator"],
        COCHE,
        _coche_stock
        + """
        Collections.sort(stock, Comparator.comparingDouble(Coche::getPrecio));
        for (Coche coche : stock) {
            System.out.println(coche);
        }""",
    ),
    _spec(
        40,
        "CochesMediaPrecio",
        "Calcula el precio medio del stock de coches.",
        "Suma precios y divide entre size.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock
        + """
        double suma;
        double media;
        suma = 0;
        for (Coche coche : stock) {
            suma += coche.getPrecio();
        }
        media = suma / stock.size();
        System.out.println("Media: " + media);""",
    ),
]

# U05 E41-E50 Concesionario
BLOCK_SPECS += [
    _spec(
        41,
        "ConcesionarioAnadir",
        "Metodo anadirCoche(ArrayList,Coche) que hace add. main anade dos coches.",
        "Encapsular add en un metodo estatico.",
        ["java.util.ArrayList"],
        COCHE
        + """

    static void anadirCoche(ArrayList<Coche> stock, Coche coche) {
        stock.add(coche);
    }""",
        """ArrayList<Coche> stock = new ArrayList<>();
        anadirCoche(stock, new Coche("Seat", 10000));
        anadirCoche(stock, new Coche("BMW", 35000));
        System.out.println(stock.size());""",
    ),
    _spec(
        42,
        "ConcesionarioListar",
        "Metodo listarStock que recibe ArrayList y recorre con for-each.",
        "Separar logica de impresion del main.",
        ["java.util.ArrayList"],
        COCHE
        + """

    static void listarStock(ArrayList<Coche> stock) {
        for (Coche coche : stock) {
            System.out.println(coche);
        }
    }""",
        """ArrayList<Coche> stock = new ArrayList<>();
        stock.add(new Coche("Seat", 10000));
        stock.add(new Coche("BMW", 35000));
        listarStock(stock);""",
    ),
    _spec(
        43,
        "ConcesionarioContarMarca",
        "Metodo contarMarca(stock, marca) devuelve int con coincidencias.",
        "Recorrer y comparar getMarca con equals.",
        ["java.util.ArrayList"],
        COCHE
        + """

    static int contarMarca(ArrayList<Coche> stock, String marca) {
        int contador;
        contador = 0;
        for (Coche coche : stock) {
            if (marca.equals(coche.getMarca())) {
                contador++;
            }
        }
        return contador;
    }""",
        """ArrayList<Coche> stock = new ArrayList<>();
        stock.add(new Coche("Seat", 10000));
        stock.add(new Coche("Seat", 12000));
        stock.add(new Coche("BMW", 35000));
        System.out.println("Seat: " + contarMarca(stock, "Seat"));""",
    ),
    _spec(
        44,
        "ConcesionarioPrecioTotal",
        "Metodo double precioTotal(ArrayList<Coche>) suma getPrecio.",
        "Acumulador en el metodo auxiliar.",
        ["java.util.ArrayList"],
        COCHE
        + """

    static double precioTotal(ArrayList<Coche> stock) {
        double suma;
        suma = 0;
        for (Coche coche : stock) {
            suma += coche.getPrecio();
        }
        return suma;
    }""",
        """ArrayList<Coche> stock = new ArrayList<>();
        stock.add(new Coche("Seat", 10000));
        stock.add(new Coche("BMW", 35000));
        System.out.println(precioTotal(stock));""",
    ),
    _spec(
        45,
        "ConcesionarioVender",
        "Metodo vender(stock, indice) hace remove en esa posicion si es valida.",
        "Comprobar indice antes de remove.",
        ["java.util.ArrayList"],
        COCHE
        + """

    static void vender(ArrayList<Coche> stock, int indice) {
        if (indice >= 0 && indice < stock.size()) {
            stock.remove(indice);
            System.out.println("Vendido indice " + indice);
        } else {
            System.out.println("Indice invalido");
        }
    }""",
        """ArrayList<Coche> stock = new ArrayList<>();
        stock.add(new Coche("Seat", 10000));
        stock.add(new Coche("BMW", 35000));
        vender(stock, 0);
        System.out.println("Quedan: " + stock.size());""",
    ),
    _spec(
        46,
        "ConcesionarioMasCaro",
        "Metodo opcionalCocheMasCaro devuelve el Coche con mayor precio o null si vacio.",
        "Recorrer comparando getPrecio.",
        ["java.util.ArrayList"],
        COCHE
        + """

    static Coche cocheMasCaro(ArrayList<Coche> stock) {
        int posicion;
        Coche mejor;
        if (stock.isEmpty()) {
            return null;
        }
        mejor = stock.get(0);
        for (posicion = 1; posicion < stock.size(); posicion++) {
            if (stock.get(posicion).getPrecio() > mejor.getPrecio()) {
                mejor = stock.get(posicion);
            }
        }
        return mejor;
    }""",
        """ArrayList<Coche> stock = new ArrayList<>();
        stock.add(new Coche("Seat", 10000));
        stock.add(new Coche("BMW", 35000));
        System.out.println(cocheMasCaro(stock));""",
    ),
    _spec(
        47,
        "ConcesionarioBuscarPrecio",
        "Metodo existePrecioMenorQue(stock, limite) devuelve boolean.",
        "Devuelve true si algun getPrecio es menor que limite.",
        ["java.util.ArrayList"],
        COCHE
        + """

    static boolean existePrecioMenorQue(ArrayList<Coche> stock, double limite) {
        for (Coche coche : stock) {
            if (coche.getPrecio() < limite) {
                return true;
            }
        }
        return false;
    }""",
        """ArrayList<Coche> stock = new ArrayList<>();
        stock.add(new Coche("Seat", 10000));
        stock.add(new Coche("BMW", 35000));
        System.out.println(existePrecioMenorQue(stock, 15000));""",
    ),
    _spec(
        48,
        "ConcesionarioMenuSimple",
        "ArrayList stock y muestra menu 1 listar 2 contar 0 salir con Scanner (fijo opcion 1 en demo).",
        "Simular menu leyendo una linea del teclado.",
        ["java.util.ArrayList", "java.util.Scanner"],
        COCHE,
        """Scanner teclado = new Scanner(System.in);
        ArrayList<Coche> stock = new ArrayList<>();
        String linea;
        stock.add(new Coche("Seat", 10000));
        System.out.println("1 listar 0 salir");
        System.out.print("Opcion: ");
        linea = teclado.nextLine();
        if ("1".equals(linea.trim())) {
            for (Coche coche : stock) {
                System.out.println(coche);
            }
        }""",
    ),
    _spec(
        49,
        "ConcesionarioClonarLista",
        "Crea copia del stock con new ArrayList<>(stock) y anade un coche solo a la copia.",
        "El constructor copia referencias; el original no cambia de tamano.",
        ["java.util.ArrayList"],
        COCHE,
        """ArrayList<Coche> stock = new ArrayList<>();
        ArrayList<Coche> copia;
        stock.add(new Coche("Seat", 10000));
        copia = new ArrayList<>(stock);
        copia.add(new Coche("BMW", 35000));
        System.out.println("Original: " + stock.size());
        System.out.println("Copia: " + copia.size());""",
    ),
    _spec(
        50,
        "ConcesionarioRepasoOps",
        "Stock con tres coches: muestra size, suma precios y el mas caro en un main.",
        "Integracion de recorrido y comparacion.",
        ["java.util.ArrayList"],
        COCHE,
        _coche_stock
        + """
        double suma;
        double maximo;
        int posicion;
        suma = 0;
        maximo = stock.get(0).getPrecio();
        for (Coche coche : stock) {
            suma += coche.getPrecio();
        }
        for (posicion = 0; posicion < stock.size(); posicion++) {
            if (stock.get(posicion).getPrecio() > maximo) {
                maximo = stock.get(posicion).getPrecio();
            }
        }
        System.out.println(stock.size() + " coches, suma " + suma + ", max " + maximo);""",
    ),
]

# U06 gaps E52-E53
BLOCK_SPECS += [
    _spec(
        52,
        "HashMapSize",
        "Mapa con tres claves. Muestra size despues de los put.",
        "size cuenta pares clave-valor.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Integer> notas = new HashMap<>();
        notas.put("Ana", 7);
        notas.put("Luis", 5);
        notas.put("Sara", 9);
        System.out.println("Pares: " + notas.size());""",
    ),
    _spec(
        53,
        "HashMapIsEmpty",
        "Crea HashMap vacio, muestra isEmpty, anade un par y vuelve a comprobar.",
        "isEmpty cambia tras el primer put.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, String> datos = new HashMap<>();
        System.out.println("Vacio: " + datos.isEmpty());
        datos.put("id", "1");
        System.out.println("Vacio: " + datos.isEmpty());""",
    ),
]

# U07 E61-E70
BLOCK_SPECS += [
    _spec(
        61,
        "HashMapKeySet",
        "Mapa Lunes 1 Martes 2. Imprime keySet.",
        "keySet devuelve las claves sin los valores.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Integer> dias = new HashMap<>();
        dias.put("Lunes", 1);
        dias.put("Martes", 2);
        System.out.println(dias.keySet());""",
    ),
    _spec(
        62,
        "HashMapValues",
        "Mapa con dos notas. Imprime values.",
        "values devuelve coleccion de valores.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Integer> notas = new HashMap<>();
        notas.put("UT1", 8);
        notas.put("UT2", 6);
        System.out.println(notas.values());""",
    ),
    _spec(
        63,
        "HashMapGetOrDefault",
        "Pide clave inexistente con getOrDefault y valor 0.",
        "Evita null cuando falta la clave.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Integer> stock = new HashMap<>();
        stock.put("A", 3);
        System.out.println(stock.getOrDefault("B", 0));""",
    ),
    _spec(
        64,
        "HashMapPutIfAbsent",
        "putIfAbsent solo inserta si la clave no existia.",
        "La segunda llamada no sobrescribe.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Integer> mapa = new HashMap<>();
        mapa.putIfAbsent("x", 10);
        mapa.putIfAbsent("x", 99);
        System.out.println(mapa.get("x"));""",
    ),
    _spec(
        65,
        "HashMapRecorrerKeys",
        "Recorre keySet con for-each e imprime clave y get(clave).",
        "Combinar keySet con get.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Double> precios = new HashMap<>();
        precios.put("Teclado", 25.0);
        precios.put("Raton", 12.0);
        for (String clave : precios.keySet()) {
            System.out.println(clave + " -> " + precios.get(clave));
        }""",
    ),
    _spec(
        66,
        "HashMapContainsValue",
        "Comprueba containsValue para el numero 7 en un mapa de notas.",
        "containsValue busca en los valores, no en claves.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Integer> notas = new HashMap<>();
        notas.put("Ana", 7);
        notas.put("Luis", 5);
        System.out.println(notas.containsValue(7));""",
    ),
    _spec(
        67,
        "HashMapMerge",
        "Usa merge en clave ventas para sumar cantidades 2 y 3.",
        "merge combina valores con una funcion de acumulacion.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, Integer> ventas = new HashMap<>();
        ventas.merge("enero", 2, Integer::sum);
        ventas.merge("enero", 3, Integer::sum);
        System.out.println(ventas.get("enero"));""",
    ),
    _spec(
        68,
        "HashMapReplace",
        "replace cambia el valor de una clave existente.",
        "replace no inserta si la clave falta.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, String> estados = new HashMap<>();
        estados.put("pedido", "nuevo");
        estados.replace("pedido", "enviado");
        System.out.println(estados.get("pedido"));""",
    ),
    _spec(
        69,
        "HashMapAgenda",
        "Agenda nombre->telefono con dos contactos. Busca uno con containsKey.",
        "Modelo tipico de mapa como diccionario.",
        ["java.util.HashMap"],
        "",
        """HashMap<String, String> agenda = new HashMap<>();
        agenda.put("Ana", "600111222");
        agenda.put("Luis", "600333444");
        System.out.println(agenda.containsKey("Ana"));
        System.out.println(agenda.get("Luis"));""",
    ),
    _spec(
        70,
        "HashMapFrecuencia",
        "Texto a a b: cuenta frecuencia de cada letra en un HashMap.",
        "putIfAbsent y merge para acumular.",
        ["java.util.HashMap"],
        "",
        """HashMap<Character, Integer> frecuencia = new HashMap<>();
        String texto;
        int posicion;
        char letra;
        texto = "a a b";
        for (posicion = 0; posicion < texto.length(); posicion++) {
            letra = texto.charAt(posicion);
            if (letra == ' ') {
                continue;
            }
            frecuencia.merge(letra, 1, Integer::sum);
        }
        System.out.println(frecuencia);""",
    ),
]

# U08 E71-E80 Set
BLOCK_SPECS += [
    _spec(
        71,
        "HashSetBasico",
        "HashSet con java, python, java. Imprime size.",
        "El duplicado no aumenta size.",
        ["java.util.HashSet"],
        "",
        """HashSet<String> langs = new HashSet<>();
        langs.add("java");
        langs.add("python");
        langs.add("java");
        System.out.println(langs.size());""",
    ),
    _spec(
        72,
        "HashSetAddRetorno",
        "Muestra el boolean de add al repetir el mismo elemento.",
        "Segunda add devuelve false.",
        ["java.util.HashSet"],
        "",
        """HashSet<Integer> nums = new HashSet<>();
        System.out.println(nums.add(5));
        System.out.println(nums.add(5));""",
    ),
    _spec(
        73,
        "HashSetContains",
        "Set con A y B. contains de A y de Z.",
        "Busqueda por valor en conjunto.",
        ["java.util.HashSet"],
        "",
        """HashSet<String> letras = new HashSet<>();
        letras.add("A");
        letras.add("B");
        System.out.println(letras.contains("A"));
        System.out.println(letras.contains("Z"));""",
    ),
    _spec(
        74,
        "HashSetRemove",
        "Elimina B de un set y muestra el contenido.",
        "remove quita del conjunto.",
        ["java.util.HashSet"],
        "",
        """HashSet<String> letras = new HashSet<>();
        letras.add("A");
        letras.add("B");
        letras.remove("B");
        System.out.println(letras);""",
    ),
    _spec(
        75,
        "HashSetForEach",
        "Recorre un HashSet de enteros con for-each.",
        "Orden no garantizado en HashSet.",
        ["java.util.HashSet"],
        "",
        """HashSet<Integer> nums = new HashSet<>();
        nums.add(3);
        nums.add(1);
        nums.add(2);
        for (Integer valor : nums) {
            System.out.println(valor);
        }""",
    ),
    _spec(
        76,
        "HashSetDesdeLista",
        "Lista con duplicados: crea HashSet desde ella para quedar unicos.",
        "Constructor HashSet(Collection) copia sin repetir.",
        ["java.util.ArrayList", "java.util.HashSet"],
        "",
        """ArrayList<String> lista = new ArrayList<>();
        HashSet<String> unicos;
        lista.add("rojo");
        lista.add("azul");
        lista.add("rojo");
        unicos = new HashSet<>(lista);
        System.out.println(unicos);""",
    ),
    _spec(
        77,
        "TreeSetOrden",
        "TreeSet con 5,2,8 muestra orden natural.",
        "TreeSet ordena al insertar.",
        ["java.util.TreeSet"],
        "",
        """TreeSet<Integer> ordenado = new TreeSet<>();
        ordenado.add(5);
        ordenado.add(2);
        ordenado.add(8);
        System.out.println(ordenado);""",
    ),
    _spec(
        78,
        "TreeSetCadenas",
        "TreeSet con nombres Carlos, Ana, Luis.",
        "Orden lexicografico de String.",
        ["java.util.TreeSet"],
        "",
        """TreeSet<String> nombres = new TreeSet<>();
        nombres.add("Carlos");
        nombres.add("Ana");
        nombres.add("Luis");
        System.out.println(nombres);""",
    ),
    _spec(
        79,
        "SetUnion",
        "Dos HashSet de enteros: union en un tercero con addAll.",
        "addAll incorpora elementos del otro conjunto.",
        ["java.util.HashSet"],
        "",
        """HashSet<Integer> a = new HashSet<>();
        HashSet<Integer> b = new HashSet<>();
        HashSet<Integer> union;
        a.add(1);
        a.add(2);
        b.add(2);
        b.add(3);
        union = new HashSet<>(a);
        union.addAll(b);
        System.out.println(union);""",
    ),
    _spec(
        80,
        "SetTamanos",
        "Compara size de lista con duplicados y HashSet creado desde ella.",
        "El set tiene menos o igual elementos.",
        ["java.util.ArrayList", "java.util.HashSet"],
        "",
        """ArrayList<Integer> lista = new ArrayList<>();
        HashSet<Integer> unicos;
        lista.add(1);
        lista.add(1);
        lista.add(2);
        unicos = new HashSet<>(lista);
        System.out.println("lista=" + lista.size() + " set=" + unicos.size());""",
    ),
]

# U09 E81-E90 Set ops
BLOCK_SPECS += [
    _spec(
        81,
        "SetInterseccion",
        "Interseccion de dos HashSet con retainAll.",
        "retainAll deja solo comunes.",
        ["java.util.HashSet"],
        "",
        """HashSet<Integer> a = new HashSet<>();
        HashSet<Integer> b = new HashSet<>();
        a.add(1);
        a.add(2);
        a.add(3);
        b.add(2);
        b.add(3);
        b.add(4);
        a.retainAll(b);
        System.out.println(a);""",
    ),
    _spec(
        82,
        "SetDiferencia",
        "removeAll quita de A los elementos que estan en B.",
        "Diferencia de conjuntos en A.",
        ["java.util.HashSet"],
        "",
        """HashSet<Integer> a = new HashSet<>();
        HashSet<Integer> b = new HashSet<>();
        a.add(1);
        a.add(2);
        a.add(3);
        b.add(2);
        b.add(9);
        a.removeAll(b);
        System.out.println(a);""",
    ),
    _spec(
        83,
        "SetEquals",
        "Dos sets con mismos elementos: equals entre conjuntos.",
        "equals ignora orden e instancia si contenido igual.",
        ["java.util.HashSet"],
        "",
        """HashSet<String> uno = new HashSet<>();
        HashSet<String> dos = new HashSet<>();
        uno.add("a");
        uno.add("b");
        dos.add("b");
        dos.add("a");
        System.out.println(uno.equals(dos));""",
    ),
    _spec(
        84,
        "SetIsEmpty",
        "HashSet vacio y tras un add.",
        "isEmpty refleja si hay elementos.",
        ["java.util.HashSet"],
        "",
        """HashSet<String> tags = new HashSet<>();
        System.out.println(tags.isEmpty());
        tags.add("java");
        System.out.println(tags.isEmpty());""",
    ),
    _spec(
        85,
        "SetClear",
        "Llena un set, clear y comprueba size.",
        "clear deja el conjunto vacio.",
        ["java.util.HashSet"],
        "",
        """HashSet<Integer> nums = new HashSet<>();
        nums.add(1);
        nums.add(2);
        nums.clear();
        System.out.println(nums.size());""",
    ),
    _spec(
        86,
        "SetToArray",
        "Convierte HashSet a array con toArray(new String[0]).",
        "toArray devuelve array con elementos del set.",
        ["java.util.HashSet"],
        "",
        """HashSet<String> colores = new HashSet<>();
        String[] array;
        colores.add("rojo");
        colores.add("azul");
        array = colores.toArray(new String[0]);
        System.out.println(array.length);""",
    ),
    _spec(
        87,
        "SetIterator",
        "Recorre HashSet con Iterator.",
        "Mismo patron que en listas.",
        ["java.util.HashSet", "java.util.Iterator"],
        "",
        """HashSet<String> datos = new HashSet<>();
        Iterator<String> recorrido;
        datos.add("uno");
        datos.add("dos");
        recorrido = datos.iterator();
        while (recorrido.hasNext()) {
            System.out.println(recorrido.next());
        }""",
    ),
    _spec(
        88,
        "SetPalabrasUnicas",
        "Separa palabras de texto corto en HashSet para contar unicas.",
        "split y add cada token.",
        ["java.util.HashSet"],
        "",
        """HashSet<String> unicas = new HashSet<>();
        String texto;
        String[] partes;
        int posicion;
        texto = "sol sol luna";
        partes = texto.split(" ");
        for (posicion = 0; posicion < partes.length; posicion++) {
            unicas.add(partes[posicion]);
        }
        System.out.println("Unicas: " + unicas.size());""",
    ),
    _spec(
        89,
        "SetContieneTodos",
        "containsAll comprueba si un set incluye todos los de otro.",
        "Util para validar subconjuntos.",
        ["java.util.HashSet"],
        "",
        """HashSet<Integer> grande = new HashSet<>();
        HashSet<Integer> pequeno = new HashSet<>();
        grande.add(1);
        grande.add(2);
        grande.add(3);
        pequeno.add(2);
        pequeno.add(3);
        System.out.println(grande.containsAll(pequeno));""",
    ),
    _spec(
        90,
        "SetRepasoOps",
        "Lista con duplicados: imprime size lista, crea set, union con otro set.",
        "Repaso addAll y deduplicacion.",
        ["java.util.ArrayList", "java.util.HashSet"],
        "",
        """ArrayList<String> lista = new ArrayList<>();
        HashSet<String> unicos;
        HashSet<String> extra;
        lista.add("a");
        lista.add("a");
        lista.add("b");
        unicos = new HashSet<>(lista);
        extra = new HashSet<>();
        extra.add("b");
        extra.add("c");
        unicos.addAll(extra);
        System.out.println(unicos);""",
    ),
]

# U10 E91-E100 LinkedList
BLOCK_SPECS += [
    _spec(
        91,
        "LinkedListBasico",
        "LinkedList de ciudades con add al final y muestra size.",
        "Misma API que ArrayList para add.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> ciudades = new LinkedList<>();
        ciudades.add("Madrid");
        ciudades.add("Barcelona");
        System.out.println(ciudades.size());""",
    ),
    _spec(
        92,
        "LinkedListGet",
        "LinkedList 10,20,30. get indice 1.",
        "get funciona igual que en ArrayList.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<Integer> nums = new LinkedList<>();
        nums.add(10);
        nums.add(20);
        nums.add(30);
        System.out.println(nums.get(1));""",
    ),
    _spec(
        93,
        "LinkedListForEach",
        "Recorre LinkedList con for-each.",
        "Recorrido identico a ArrayList.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> items = new LinkedList<>();
        items.add("uno");
        items.add("dos");
        for (String item : items) {
            System.out.println(item);
        }""",
    ),
    _spec(
        94,
        "LinkedListRemove",
        "Elimina el elemento en indice 0 de una LinkedList.",
        "remove(indice) desplaza el resto.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> cola = new LinkedList<>();
        cola.add("A");
        cola.add("B");
        cola.remove(0);
        System.out.println(cola);""",
    ),
    _spec(
        95,
        "LinkedListAddFirst",
        "addFirst inserta al inicio de la lista.",
        "Primer elemento visible con get(0).",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> pasos = new LinkedList<>();
        pasos.add("medio");
        pasos.addFirst("inicio");
        System.out.println(pasos.get(0));""",
    ),
    _spec(
        96,
        "LinkedListAddLast",
        "addLast anade al final (equivalente a add).",
        "Ultimo indice es size()-1.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<Integer> nums = new LinkedList<>();
        int ultimo;
        nums.add(1);
        nums.addLast(2);
        ultimo = nums.size() - 1;
        System.out.println(nums.get(ultimo));""",
    ),
    _spec(
        97,
        "LinkedListComoCola",
        "Simula cola: offer al final y poll al inicio.",
        "Deque via LinkedList.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> cola = new LinkedList<>();
        cola.offer("primero");
        cola.offer("segundo");
        System.out.println(cola.poll());
        System.out.println(cola);""",
    ),
    _spec(
        98,
        "LinkedListComoPila",
        "push y pop en LinkedList como pila.",
        "push al inicio, pop quita el primero.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<Integer> pila = new LinkedList<>();
        pila.push(1);
        pila.push(2);
        System.out.println(pila.pop());
        System.out.println(pila);""",
    ),
    _spec(
        99,
        "LinkedListPeek",
        "peekFirst sin quitar el primer elemento.",
        "peek observa sin modificar.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> lista = new LinkedList<>();
        lista.add("A");
        lista.add("B");
        System.out.println(lista.peekFirst());
        System.out.println(lista.size());""",
    ),
    _spec(
        100,
        "LinkedListIterator",
        "Iterator sobre LinkedList.",
        "Mismo patron de recorrido.",
        ["java.util.Iterator", "java.util.LinkedList"],
        "",
        """LinkedList<String> datos = new LinkedList<>();
        Iterator<String> recorrido;
        datos.add("x");
        datos.add("y");
        recorrido = datos.iterator();
        while (recorrido.hasNext()) {
            System.out.println(recorrido.next());
        }""",
    ),
]

# U11 E101-E110 extremos
BLOCK_SPECS += [
    _spec(
        101,
        "LinkedListGetFirst",
        "getFirst devuelve el primer nodo.",
        "Metodo especifico de LinkedList.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> lista = new LinkedList<>();
        lista.add("ini");
        lista.add("fin");
        System.out.println(lista.getFirst());""",
    ),
    _spec(
        102,
        "LinkedListGetLast",
        "getLast devuelve el ultimo.",
        "Par de getFirst para extremos.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> lista = new LinkedList<>();
        lista.add("ini");
        lista.add("fin");
        System.out.println(lista.getLast());""",
    ),
    _spec(
        103,
        "LinkedListRemoveFirst",
        "removeFirst quita y devuelve el primero.",
        "Lista queda sin ese elemento.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<Integer> nums = new LinkedList<>();
        nums.add(5);
        nums.add(6);
        System.out.println(nums.removeFirst());
        System.out.println(nums);""",
    ),
    _spec(
        104,
        "LinkedListRemoveLast",
        "removeLast quita el ultimo elemento.",
        "size disminuye en uno.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> items = new LinkedList<>();
        items.add("a");
        items.add("b");
        items.removeLast();
        System.out.println(items);""",
    ),
    _spec(
        105,
        "LinkedListOfferFirst",
        "offerFirst inserta al frente.",
        "Util en colas dobles.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> lista = new LinkedList<>();
        lista.add("nucleo");
        lista.offerFirst("frente");
        System.out.println(lista);""",
    ),
    _spec(
        106,
        "LinkedListOfferLast",
        "offerLast al final de la cadena.",
        "Equivalente a offer en cola.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> lista = new LinkedList<>();
        lista.offerLast("uno");
        lista.offerLast("dos");
        System.out.println(lista);""",
    ),
    _spec(
        107,
        "LinkedListPollLast",
        "pollLast extrae el ultimo o null si vacia.",
        "Operacion en extremo derecho.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<Integer> nums = new LinkedList<>();
        nums.add(1);
        nums.add(2);
        System.out.println(nums.pollLast());
        System.out.println(nums);""",
    ),
    _spec(
        108,
        "LinkedListDescendingIterator",
        "Recorre con descendingIterator de final a inicio.",
        "Iterador inverso de la lista.",
        ["java.util.Iterator", "java.util.LinkedList"],
        "",
        """LinkedList<String> lista = new LinkedList<>();
        Iterator<String> recorrido;
        lista.add("1");
        lista.add("2");
        lista.add("3");
        recorrido = lista.descendingIterator();
        while (recorrido.hasNext()) {
            System.out.println(recorrido.next());
        }""",
    ),
    _spec(
        109,
        "LinkedListAlternarExtremos",
        "addFirst y addLast alternados para construir lista.",
        "Ver orden resultante al imprimir.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<String> lista = new LinkedList<>();
        lista.addLast("B");
        lista.addFirst("A");
        lista.addLast("C");
        System.out.println(lista);""",
    ),
    _spec(
        110,
        "LinkedListVaciarExtremos",
        "Mientras size>1, pollFirst y pollLast alternando hasta uno.",
        "Reducir lista desde ambos extremos.",
        ["java.util.LinkedList"],
        "",
        """LinkedList<Integer> nums = new LinkedList<>();
        nums.add(1);
        nums.add(2);
        nums.add(3);
        nums.add(4);
        while (nums.size() > 1) {
            nums.pollFirst();
            if (nums.size() > 1) {
                nums.pollLast();
            }
        }
        System.out.println(nums);""",
    ),
]

# U12 E111-E120 Repaso
BLOCK_SPECS += [
    _spec(
        111,
        "RepasoListaSet",
        "ArrayList con duplicados y HashSet para unicos. Imprime ambos size.",
        "Patron del repaso de colecciones.",
        ["java.util.ArrayList", "java.util.HashSet"],
        "",
        """ArrayList<String> lista = new ArrayList<>();
        HashSet<String> unicos;
        lista.add("Ana");
        lista.add("Luis");
        lista.add("Ana");
        unicos = new HashSet<>(lista);
        System.out.println("lista=" + lista.size() + " unicos=" + unicos.size());""",
    ),
    _spec(
        112,
        "RepasoListaMapa",
        "Recorre lista de nombres y guarda longitud en HashMap.",
        "Como U12 teoria: lista, set, mapa.",
        ["java.util.ArrayList", "java.util.HashMap", "java.util.HashSet"],
        "",
        """ArrayList<String> nombres = new ArrayList<>();
        HashSet<String> unicos = new HashSet<>();
        HashMap<String, Integer> longitudes = new HashMap<>();
        nombres.add("Ana");
        nombres.add("Luis");
        nombres.add("Ana");
        unicos.addAll(nombres);
        for (String nombre : unicos) {
            longitudes.put(nombre, nombre.length());
        }
        System.out.println(longitudes);""",
    ),
    _spec(
        113,
        "RepasoBuscarEnLista",
        "Busca texto en ArrayList con contains y muestra indice con indexOf.",
        "Operaciones de busqueda combinadas.",
        ["java.util.ArrayList"],
        "",
        """ArrayList<String> tags = new ArrayList<>();
        tags.add("java");
        tags.add("spring");
        tags.add("sql");
        System.out.println(tags.contains("spring"));
        System.out.println(tags.indexOf("spring"));""",
    ),
    _spec(
        114,
        "RepasoMapaLista",
        "Mapa modulo->nota y lista de modulos aprobados (>=5).",
        "values y get en bucle.",
        ["java.util.ArrayList", "java.util.HashMap"],
        "",
        """HashMap<String, Integer> notas = new HashMap<>();
        ArrayList<String> aprobados = new ArrayList<>();
        notas.put("0483", 7);
        notas.put("0485", 4);
        notas.put("0487", 8);
        for (String modulo : notas.keySet()) {
            if (notas.get(modulo) >= 5) {
                aprobados.add(modulo);
            }
        }
        System.out.println(aprobados);""",
    ),
    _spec(
        115,
        "RepasoSetMapa",
        "Set de emails unicos y mapa email->dominio (parte tras @).",
        "Procesar cadenas al insertar en mapa.",
        ["java.util.HashMap", "java.util.HashSet"],
        "",
        """HashSet<String> emails = new HashSet<>();
        HashMap<String, String> dominios = new HashMap<>();
        String correo;
        int arroba;
        emails.add("a@b.es");
        emails.add("c@b.es");
        for (String email : emails) {
            arroba = email.indexOf('@');
            if (arroba >= 0) {
                correo = email.substring(0, arroba);
                dominios.put(correo, email.substring(arroba + 1));
            }
        }
        System.out.println(dominios);""",
    ),
    _spec(
        116,
        "RepasoLinkedArray",
        "Copia ArrayList a LinkedList y anade al inicio un elemento.",
        "Cambio de implementacion de lista.",
        ["java.util.ArrayList", "java.util.LinkedList"],
        "",
        """ArrayList<Integer> origen = new ArrayList<>();
        LinkedList<Integer> destino;
        origen.add(2);
        origen.add(3);
        destino = new LinkedList<>(origen);
        destino.addFirst(1);
        System.out.println(destino);""",
    ),
    _spec(
        117,
        "RepasoFrecuenciaSet",
        "Cuenta letras unicas con set y frecuencia con mapa del mismo texto.",
        "Dos estructuras sobre mismos datos.",
        ["java.util.HashMap", "java.util.HashSet"],
        "",
        """String texto = "aba";
        HashSet<Character> letras = new HashSet<>();
        HashMap<Character, Integer> freq = new HashMap<>();
        int posicion;
        char letra;
        for (posicion = 0; posicion < texto.length(); posicion++) {
            letra = texto.charAt(posicion);
            letras.add(letra);
            freq.merge(letra, 1, Integer::sum);
        }
        System.out.println("unicas=" + letras.size() + " freq=" + freq);""",
    ),
    _spec(
        118,
        "RepasoInvertirLista",
        "Invierte ArrayList de tres enteros con Collections.reverse.",
        "Utilidad sobre lista mutable.",
        ["java.util.ArrayList", "java.util.Collections"],
        "",
        """ArrayList<Integer> nums = new ArrayList<>();
        nums.add(1);
        nums.add(2);
        nums.add(3);
        Collections.reverse(nums);
        System.out.println(nums);""",
    ),
    _spec(
        119,
        "RepasoOrdenarLista",
        "Ordena ArrayList de nombres con Collections.sort.",
        "Orden lexicografico.",
        ["java.util.ArrayList", "java.util.Collections"],
        "",
        """ArrayList<String> nombres = new ArrayList<>();
        nombres.add("Carlos");
        nombres.add("Ana");
        nombres.add("Luis");
        Collections.sort(nombres);
        System.out.println(nombres);""",
    ),
    _spec(
        120,
        "RepasoIntegral",
        "Mini demo: lista con duplicados, set unicos, mapa tamano, linked copia.",
        "Repaso final alineado con U12_Repaso en teoria.",
        ["java.util.ArrayList", "java.util.HashMap", "java.util.HashSet", "java.util.LinkedList"],
        "",
        """ArrayList<String> nombres = new ArrayList<>();
        HashSet<String> unicos = new HashSet<>();
        HashMap<String, Integer> longitudes = new HashMap<>();
        LinkedList<String> copia;
        nombres.add("Ana");
        nombres.add("Luis");
        nombres.add("Ana");
        unicos.addAll(nombres);
        for (String nombre : unicos) {
            longitudes.put(nombre, nombre.length());
        }
        copia = new LinkedList<>(nombres);
        System.out.println("lista=" + nombres.size() + " unicos=" + unicos + " mapa=" + longitudes + " linked=" + copia.size());""",
    ),
]