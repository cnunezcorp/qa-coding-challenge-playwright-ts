/**
 * Enum que representa los colores disponibles.
 *
 * Cada color contiene su código hexadecimal que se utiliza
 * para aplicar el estilo al texto.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
export class Color {
    static ROJO = new Color('#cc0000');
    static AZUL = new Color('#0000cc');
    static VERDE = new Color('#00cc00');
    static AMARILLO = new Color('#cccc00');
    static NEGRO = new Color('#000000');

    private codigoHex: string;

    constructor(codigoHex: string) {
        this.codigoHex = codigoHex;
    }

    getCodigoHex(): string {
        return this.codigoHex;
    }

    static valueOf(name: string): Color {
        const upperName = name.toUpperCase();
        switch (upperName) {
            case 'ROJO':
                return Color.ROJO;
            case 'AZUL':
                return Color.AZUL;
            case 'VERDE':
                return Color.VERDE;
            case 'AMARILLO':
                return Color.AMARILLO;
            case 'NEGRO':
                return Color.NEGRO;
            default:
                return Color.ROJO;
        }
    }
}

