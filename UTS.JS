class Cuti {
    constructor (nama, kuota) {
        this.nama = nama;
        this.kuota = kuota;
    }


ajukanCuti(hari) { 
    if (hari <= this.kuota) {
      this.kuota -= hari;
      console.log(`Cuti ${this.nama} disetujui selama ${hari} hari. Sisa kuota: ${this.kuota} hari.`);
    } else {
      console.log("Kuota anda tidak cukup untuk mengajukan cuti ini");
    }
  }
}

class CutiTahunan extends Cuti {
  constructor() {
    super("Tahunan", 12);
  }
}

class CutiSakit extends Cuti {
  constructor() {
    super("Sakit", 2);
  }
}

class CutiMelahirkan extends Cuti {
  constructor() {
    super("Melahirkan", 90);
  }
}

const tahunan = new CutiTahunan();
const sakit = new CutiSakit();
const melahirkan = new CutiMelahirkan();

tahunan.ajukanCuti(5);
sakit.ajukanCuti(3);       
melahirkan.ajukanCuti(60);
