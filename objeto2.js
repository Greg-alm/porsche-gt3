let carro  ={
    marca:"porsche",
    modelo:"911 gt3 rs",
    ano:2024,
    cor:"shark blue",
    motor: "4.0 boxter",
    freio:"disco de ceramica",
ligar:function(){
    console.log("O carro ligou")
},
mostrarInfo: function(){
    console.log(`marca:${this.marca},\nmodelo:${this.modelo},\nano:${this.ano},\ncor:${this.cor},\nmotor:${this.motor},\nfreio:${this.freio}`)
}
} 
carro.ligar();
carro.mostrarInfo();