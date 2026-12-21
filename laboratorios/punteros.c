/* Ejecutar tras dibujar el estado de cada objeto en papel. */
#include <assert.h>
#include <stddef.h>
#include <stdio.h>

static int suma(const int *p, size_t n) {
    const int *fin = p + n;
    int total = 0;
    while (p != fin) {
        total += *p;
        ++p;
    }
    return total;
}

int main(void) {
    int a[] = {7, 11, 13};
    int *p = a;
    ++p;
    ++(*p);
    printf("Paso %zu bytes, índice %td, valor %d\n", sizeof *p, p - a, *p);
    for (size_t i = 0; i < 3; ++i)
        printf("%zu %p %d\n", i, (void *)&a[i], a[i]);
    assert(suma(a, 0) == 0);
    assert(suma(a, 1) == 7);
    assert(suma(a, 3) == 32);
    return 0;
}
