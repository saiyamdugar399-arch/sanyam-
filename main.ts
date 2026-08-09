input.onSound(DetectedSound.Loud, function () {
    pauseUntil(() => led.point(input.soundLevel(), 0))
    pauseUntil(() => true)
})
music.setVolume(music.volume())
music.ringTone(262)
basic.showIcon(IconNames.Heart)
music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
basic.showLeds(`
    . # . . .
    . . # . .
    . . . # .
    . . . . .
    # . . . .
    `)
led.plotBarGraph(
input.lightLevel(),
262
)
control.raiseEvent(
EventBusSource.MICROBIT_ID_BUTTON_A,
EventBusValue.MICROBIT_EVT_ANY
)
serial.redirectToUSB()
music.stopAllSounds()
