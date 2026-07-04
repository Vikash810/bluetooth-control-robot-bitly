function Left () {
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P1, 100)
}
function Forward () {
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P1, 100)
}
bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.TShirt)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.Hash), function () {
    Data = bluetooth.uartReadUntil(serial.delimiters(Delimiters.Hash))
    basic.showString(Data)
})
function Right () {
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P1, 100)
}
function Stop () {
    ContinuousServo.turn_off_motor(DigitalPin.P0)
    ContinuousServo.turn_off_motor(DigitalPin.P1)
}
function Backward () {
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P1, 100)
}
let Data = ""
bluetooth.startUartService()
basic.forever(function () {
    if (Data == "f") {
        Forward()
    } else if (Data == "B") {
        Backward()
    } else if (Data == "r") {
        Right()
    } else if (Data == "l") {
        Left()
    } else {
        Stop()
    }
})
