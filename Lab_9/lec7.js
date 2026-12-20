// ДЗ (Лекція 7): об'єкт car, методи через Object і ланцюжковий виклик
const car = {
  speedometer: 0
};

Object.defineProperties(car, {
  setSpeedometer: {
    value: function (value) {
      this.speedometer = value;
      return this;
    },
    enumerable: true
  },
  getSpeedometer: {
    value: function () {
      console.log("getSpeedometer ->", this.speedometer);
      return this;
    },
    enumerable: true
  },
  clearSpeedometr: {
    value: function () {
      this.speedometer = 0;
      console.log("clearSpeedometr ->", this.speedometer);
      return this;
    },
    enumerable: true
  },
  setSpeed: {
    value: function (value) {
      this.speedometer = value;
      return this;
    },
    enumerable: true
  },
  getSpeed: {
    value: function () {
      console.log("getSpeed ->", this.speedometer);
      return this;
    },
    enumerable: true
  },
  clearSpeed: {
    value: function () {
      this.speedometer = 0;
      console.log("clearSpeed ->", this.speedometer);
      return this;
    },
    enumerable: true
  }
});

car.setSpeedometer(90).getSpeedometer().clearSpeedometr();
car.setSpeed(200).setSpeed(300).getSpeed().clearSpeed();
