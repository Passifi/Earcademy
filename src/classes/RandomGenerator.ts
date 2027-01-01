export class RandomGenerator {

  static randomValueFromSet(values: any[]) {
    console.log(`Values length: ${values.length}`)
    var valueIndex = Math.round(Math.random() * (values.length-1));
    console.log(`Returning : ${valueIndex}`)
    return values[valueIndex];
  }

  static randomValue(min: number, max: number) {
    let range = max - min;
    return Math.floor(min + Math.random() * range)
  }

};
