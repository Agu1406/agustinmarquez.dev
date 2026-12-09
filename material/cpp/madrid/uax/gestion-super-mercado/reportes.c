#include "supermercado.h"

void generarReporteProductos(Supermercado* super) {
    float valorTotalInventario = 0;
    printf("\n=== REPORTE DE PRODUCTOS ===\n");
    printf("Total de productos: %d\n\n", super->totalProductos);
    
    for (int indice = 0; indice < super->totalProductos; indice++) {
        float valorStock = super->productos[indice].precio * super->productos[indice].stock;
        printf("Producto #%d:\n", indice + 1);
        printf("  Código: %d\n", super->productos[indice].codigo);
        printf("  Nombre: %s\n", super->productos[indice].nombre);
        printf("  Precio: %.2f\n", super->productos[indice].precio);
        printf("  Stock: %d\n", super->productos[indice].stock);
        printf("  Valor total en stock: %.2f\n\n", valorStock);
        
        valorTotalInventario += valorStock;
    }
    
    printf("Valor total del inventario: %.2f\n", valorTotalInventario);
    printf("============================\n");
}

void buscarPorNombre(Supermercado* super, const char* nombre) {
    int encontrados = 0;
    printf("\nResultados de búsqueda para '%s':\n", nombre);
    
    for (int indice = 0; indice < super->totalProductos; indice++) {
        if (strstr(super->productos[indice].nombre, nombre) != NULL) {
            printf("Código: %d, Nombre: %s, Precio: %.2f, Stock: %d\n",
                   super->productos[indice].codigo,
                   super->productos[indice].nombre,
                   super->productos[indice].precio,
                   super->productos[indice].stock);
            encontrados++;
        }
    }
    
    if (encontrados == 0) {
        printf("No se encontraron productos que coincidan con la búsqueda\n");
    }
}

void buscarPorRangoPrecio(Supermercado* super, float minPrecio, float maxPrecio) {
    int encontrados = 0;
    printf("\nProductos entre %.2f y %.2f:\n", minPrecio, maxPrecio);
    
    for (int indice = 0; indice < super->totalProductos; indice++) {
        if (super->productos[indice].precio >= minPrecio && 
            super->productos[indice].precio <= maxPrecio) {
            printf("Código: %d, Nombre: %s, Precio: %.2f, Stock: %d\n",
                   super->productos[indice].codigo,
                   super->productos[indice].nombre,
                   super->productos[indice].precio,
                   super->productos[indice].stock);
            encontrados++;
        }
    }
    
    if (encontrados == 0) {
        printf("No se encontraron productos en ese rango de precios\n");
    }
} 