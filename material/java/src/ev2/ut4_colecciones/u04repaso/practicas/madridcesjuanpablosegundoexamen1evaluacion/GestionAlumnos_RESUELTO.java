package ev2.ut4_colecciones.u04repaso.practicas.madridcesjuanpablosegundoexamen1evaluacion;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * Clase principal para gestionar alumnos mediante ArrayList
 * Permite agregar, listar, buscar, expulsar y consultar alumnos
  *
 * * PLANTILLA DOCENTE: completar solucion docente.
 */
public class GestionAlumnos_RESUELTO {
    
    // ArrayList para almacenar los alumnos
    private static ArrayList<AlumnoResuelto> listaAlumnos = new ArrayList<>();
    private static Scanner teclado = new Scanner(System.in);
    
    /**
     * Metodo principal que inicia la aplicacion
     */
    public static void main(String[] args) {
        int opcion;
        
        // Bucle principal del menu
        do {
            mostrarMenu();
            opcion = teclado.nextInt();
            
            switch(opcion) {
                case 1:
                    agregarAlumno();
                    break;
                case 2:
                    listarAlumnos();
                    break;
                case 3:
                    buscarAlumno();
                    break;
                case 4:
                    mostrarAlumnoMejorNota();
                    break;
                case 5:
                    expulsarAlumno();
                    break;
                case 6:
                    mostrarAlumnosNotaMinima();
                    break;
                case 7:
                    System.out.println("!Hasta luego!");
                    break;
                default:
                    System.out.println("Opcion no valida. Intentalo de nuevo.");
            }
            
        } while(opcion != 7);
    }
    
    /**
     * Muestra el menu principal de opciones
     */
    private static void mostrarMenu() {
        System.out.println("\nGESTION DE ALUMNOS");
        System.out.println("1. Agregar alumno");
        System.out.println("2. Listar alumnos");
        System.out.println("3. Buscar alumno");
        System.out.println("4. Mostrar alumno con mejor nota");
        System.out.println("5. Expulsar alumno");
        System.out.println("6. Mostrar alumnos con nota minima");
        System.out.println("7. Salir");
        System.out.print("Elige una opcion: ");
    }
    
    /**
     * Agrega un nuevo alumno a la lista
     * Solicita numero de matricula, nombre, apellido y nota media
     */
    private static void agregarAlumno() {
        System.out.println("\nAGREGAR ALUMNO");
        
        // Pedir numero de matricula
        System.out.print("Numero de matricula: ");
        String matricula = teclado.next();
        
        // Verificar si la matricula ya existe
        if (existeMatricula(matricula)) {
            System.out.println("ERROR: Ya existe un alumno con esa matricula.");
            return;
        }
        
        // Pedir nombre
        System.out.print("Nombre: ");
        String nombre = teclado.next();
        
        // Pedir apellido
        System.out.print("Apellido: ");
        String apellido = teclado.next();
        
        // Pedir nota media
        System.out.print("Nota media (0-10): ");
        double notaMedia = teclado.nextDouble();
        
        // Crear y agregar el alumno
        AlumnoResuelto alumno = new AlumnoResuelto(matricula, nombre, apellido, notaMedia);
        listaAlumnos.add(alumno);
        
        System.out.println("AlumnoResuelto agregado correctamente.");
    }
    
    /**
     * Lista todos los alumnos almacenados
     */
    private static void listarAlumnos() {
        System.out.println("\nLISTADO DE ALUMNOS");
        
        if (listaAlumnos.isEmpty()) {
            System.out.println("No hay alumnos registrados.");
            return;
        }
        
        // Mostrar cada alumno
        for (AlumnoResuelto alumno : listaAlumnos) {
            System.out.println(alumno);
        }
        
        System.out.println("\nTotal de alumnos: " + listaAlumnos.size());
    }
    
    /**
     * Busca un alumno por su numero de matricula
     */
    private static void buscarAlumno() {
        System.out.println("\nBUSCAR ALUMNO");
        
        if (listaAlumnos.isEmpty()) {
            System.out.println("No hay alumnos registrados.");
            return;
        }
        
        System.out.print("Introduce el numero de matricula: ");
        String matricula = teclado.next();
        
        // Buscar el alumno
        AlumnoResuelto alumnoEncontrado = buscarPorMatricula(matricula);
        
        if (alumnoEncontrado != null) {
            System.out.println("AlumnoResuelto encontrado:");
            System.out.println(alumnoEncontrado);
        } else {
            System.out.println("No se encontro ningun alumno con esa matricula.");
        }
    }
    
    /**
     * Muestra el alumno con la nota media mas alta
     */
    private static void mostrarAlumnoMejorNota() {
        System.out.println("\nALUMNO CON MEJOR NOTA");
        
        if (listaAlumnos.isEmpty()) {
            System.out.println("No hay alumnos registrados.");
            return;
        }
        
        // Buscar el alumno con mejor nota
        AlumnoResuelto mejorAlumno = listaAlumnos.get(0);
        for (AlumnoResuelto alumno : listaAlumnos) {
            if (alumno.getNotaMedia() > mejorAlumno.getNotaMedia()) {
                mejorAlumno = alumno;
            }
        }
        
        System.out.println("AlumnoResuelto con mejor nota:");
        System.out.println(mejorAlumno);
    }
    
    /**
     * Expulsa un alumno de la lista usando su matricula
     */
    private static void expulsarAlumno() {
        System.out.println("\nEXPULSAR ALUMNO");
        
        if (listaAlumnos.isEmpty()) {
            System.out.println("No hay alumnos registrados.");
            return;
        }
        
        System.out.print("Introduce el numero de matricula del alumno a expulsar: ");
        String matricula = teclado.next();
        
        // Buscar y eliminar el alumno
        AlumnoResuelto alumnoAEliminar = buscarPorMatricula(matricula);
        
        if (alumnoAEliminar != null) {
            listaAlumnos.remove(alumnoAEliminar);
            System.out.println("AlumnoResuelto expulsado correctamente.");
        } else {
            System.out.println("No se encontro ningun alumno con esa matricula.");
        }
    }
    
    /**
     * Muestra todos los alumnos con una nota media superior a la minima indicada
     */
    private static void mostrarAlumnosNotaMinima() {
        System.out.println("\nALUMNOS CON NOTA MINIMA");
        
        if (listaAlumnos.isEmpty()) {
            System.out.println("No hay alumnos registrados.");
            return;
        }
        
        // Pedir nota minima
        System.out.print("Introduce la nota minima (0-10): ");
        double notaMinima = teclado.nextDouble();
        
        // Buscar y mostrar alumnos con nota superior
        boolean encontrados = false;
        System.out.println("\nAlumnos con nota superior a " + notaMinima + ":");
        
        for (AlumnoResuelto alumno : listaAlumnos) {
            if (alumno.getNotaMedia() >= notaMinima) {
                System.out.println(alumno);
                encontrados = true;
            }
        }
        
        if (!encontrados) {
            System.out.println("No se encontraron alumnos con nota superior a " + notaMinima);
        } else {
            System.out.println("Busqueda completada.");
        }
    }
    
    /**
     * Verifica si existe un alumno con la matricula indicada
     */
    private static boolean existeMatricula(String matricula) {
        return buscarPorMatricula(matricula) != null;
    }
    
    /**
     * Busca un alumno por su matricula
     */
    private static AlumnoResuelto buscarPorMatricula(String matricula) {
        for (AlumnoResuelto alumno : listaAlumnos) {
            if (alumno.getMatricula().equals(matricula)) {
                return alumno;
            }
        }
        return null;
    }
}

/**
 * Clase que representa un AlumnoResuelto
 * Contiene matricula, nombre, apellido y nota media
 */
class AlumnoResuelto {
    private String matricula;
    private String nombre;
    private String apellido;
    private double notaMedia;
    
    /**
     * Constructor de la clase AlumnoResuelto
     */
    public AlumnoResuelto(String matricula, String nombre, String apellido, double notaMedia) {
        this.matricula = matricula;
        this.nombre = nombre;
        this.apellido = apellido;
        this.notaMedia = notaMedia;
    }
    
    // Getters
    public String getMatricula() {
        return matricula;
    }
    
    public String getNombre() {
        return nombre;
    }
    
    public String getApellido() {
        return apellido;
    }
    
    public double getNotaMedia() {
        return notaMedia;
    }
    
    /**
     * Devuelve una representacion en String del alumno
     */
    @Override
    public String toString() {
        return String.format("Matricula: %s | Nombre: %s %s | Nota Media: %.2f", 
                           matricula, nombre, apellido, notaMedia);
    }
}

