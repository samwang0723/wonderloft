import { Vector3, Quaternion, Matrix4, MathUtils } from 'three'

const V = (x, y, z) => new Vector3(x, y, z)
const Q = () => new Quaternion()
const smooth = MathUtils.smoothstep
const Z = V(0, 0, 1)
const rotate = (axis, angle) => Q().setFromAxisAngle(axis, angle)

// A forearm direction and a palm normal resolve all three axes, including roll.
function frame(direction, palm) {
  const side = V(0, 0, 0).crossVectors(direction, palm).normalize()
  const normal = V(0, 0, 0).crossVectors(side, direction)
  return Q().setFromRotationMatrix(new Matrix4().makeBasis(side, direction, normal))
}

function limb(make, chest, s) {
  const v = (x, y, z) => V(s * x, y, z)
  const dir = (...xyz) => v(...xyz).normalize()
  const S = v(.127, .879, -.026)
  const E = v(.248, .763, -.015)
  const W = v(.357, .659, .003)
  const shoulder = make(chest, ...S)
  const elbow = make(shoulder, ...E)
  const forearm = make(elbow, ...E.clone().lerp(W, .5))
  const wrist = make(forearm, ...W)
  const upperAxis = E.clone().sub(S).normalize()
  const lowerAxis = W.clone().sub(E).normalize()
  const fromBind = frame(lowerAxis, Z).invert()
  // The three ulnar fingers share a smooth palm cup across the webbing.
  // Each fingertip has two additional joints in the scan's own bind axes.
  const knuckles = make(wrist, s * .392, .604, .009)
  const cupAxis = dir(.66, -.79, 0).cross(Z)
  const fingers = [
    // proximal hinge, distal hinge, direction, resting adduction
    [[.402, .654, .020], [.431, .660, .030], [.051, -.007], -.43],
    [[.439, .612, .013], [.460, .598, .022], [.049, -.036], -.30],
    [[.424, .592, .010], [.439, .575, .016], [.044, -.052], .036],
    [[.406, .578, .008], [.417, .562, .014], [.036, -.054], .255],
    [[.379, .572, .015], [.382, .559, .022], [.015, -.043], .655]
  ].map(([base, tip, [x, y], inward], k) => {
    const bone = make(k < 2 ? wrist : knuckles, ...v(...base))
    const end = make(bone, ...v(...tip))
    return { bone, end, inward, bend: dir(x, y, 0).cross(Z) }
  })
  function aim(arm, lower, palm, hand = lower, roll = .122) {
    const upper = rotate(arm, s * roll).multiply(Q().setFromUnitVectors(upperAxis, arm))
    const swing = Q().setFromUnitVectors(lowerAxis, lower.clone().applyQuaternion(upper.clone().invert()))
    const lowerWorld = frame(lower, palm).multiply(fromBind)
    const twist = upper.clone().multiply(swing).invert().multiply(lowerWorld)
    if (twist.w < 0) twist.set(-twist.x, -twist.y, -twist.z, -twist.w)
    const bend = hand === lower ? Q() :
      lowerWorld.clone().invert().multiply(frame(hand, palm)).multiply(fromBind)
    // Distribute pronation down the radius instead of pinching the wrist.
    return [
      upper,
      swing.multiply(Q().slerp(twist, .22)),
      Q().slerp(twist, .42),
      Q().slerp(twist, .36).multiply(bend)
    ]
  }

  const bones = [shoulder, elbow, forearm, wrist]
  // All seated actions begin and end with the hands draped over the thighs.
  const seated = aim(dir(.31, -1, .21 + .06 * s), dir(-.134, -.465, .9),
    dir(-.64, -.76, -.25), dir(-.47 + .06 * s, -.24, .84))
  function pose(action, a, t, clock, extra) {
    const { sin, cos } = Math
    const u = Math.min(1, Math.abs(a))
    const wave = action === 'wave' && s < 0
    const think = action === 'think' && s > 0
    const phase = 2.08 * clock + s * .72
    const idle = sin(phase) + .4 * sin(phase * .62)
    const neutral = aim(
      dir(.30 + .014 * idle, -1, -.05 + .038 * sin(phase * .75)),
      dir(.126 + .016 * cos(phase), -1, .295 + .05 * idle),
      dir(-1, .03, -.19 + .075 * cos(.74 * phase)),
      dir(.045 + .018 * idle, -1, .13 + .058 * sin(phase - .4)))
    let goal = neutral, fromSeat = null
    let curl = .40, close = .94, thumb = .45
    if (wave) {
      const flick = sin(12 * t)
      goal = aim(dir(.995, -.15, .35), dir(.07 + .14 * flick, .96, .09), dir(.15 * flick, 0, 1),
        dir(.07 + .47 * sin(12 * t - .28), 1, .07 + .14 * cos(12 * t)))
      curl = .065 + .055 * cos(12 * t)
      close = .07
      thumb = .08
    } else if (think) {
      goal = aim(dir(.22, -.727, .665), dir(-.49, .84, .363), dir(-.8, -.03, -.45), dir(-.62, .78, -.246))
      curl = .95
      thumb = .22
    } else if (action === 'jump') {
      goal = a < 0
        ? aim(dir(.31, -.95, -.65), dir(.2, -.94, -.35), dir(-1, 0, .18))
        : aim(dir(.8, .22, .23), dir(.56, .87, .25), dir(-.45, 0, 1), undefined, .29)
      curl = a < 0 ? .31 : .075
      close = a < 0 ? .76 : .2
      thumb = a < 0 ? .31 : .1
    } else if (action === 'run') {
      const stride = .22 + s * .57 * sin(10 * t)
      goal = aim(dir(.32, -cos(stride), -sin(stride)),
        dir(.03, -cos(stride - 1.02), -sin(stride - 1.02)), dir(-1, 0, 0))
      curl = .89 + .06 * sin(10 * t + s)
      thumb = .69
    } else if (action === 'walk') {
      const stride = extra.stride ?? t * 5
      const swing = s * .395 * sin(stride)
      const fore = .21 - s * .36 * sin(stride - .26)
      goal = aim(dir(.31, -cos(swing), -sin(swing)),
        dir(.125, -cos(fore), sin(fore)), dir(-1, 0, -.14 - .22 * swing),
        dir(.055, -1, .15 - s * .41 * sin(stride - .52)))
      curl = .41 + .075 * s * sin(stride - .62)
    } else if (action === 'sit') {
      goal = seated
      curl = .26
      thumb = .29
    } else if (action === 'slide') {
      // Stay inside the rails, balancing forward as the chute steepens.
      const grade = smooth(extra.grade ?? .55, .10, .60)
      fromSeat = smooth(t, 0, .39) * (1 - smooth(t, 1.14, 1.65)) * (.73 + .27 * grade)
      const open = smooth(t, .91, 1.12)
      goal = aim(dir(.287 + .293 * open, -.74 + .08 * s, .49),
        dir(.062 + .258 * open, -.32, .89 + .11 * s),
        dir(-.35, -.75, .25), dir(.06 + .17 * open, -.39 + .08 * s, .86))
      curl = .16
      close = .38
      thumb = .17
    } else if (action === 'rest') {
      fromSeat = extra.lie ?? 1
      goal = s > 0
        ? aim(dir(.33, -1, -.02), dir(.124, -1, .14), dir(-.63, .05, 1), dir(.044, -1, .02))
        : aim(dir(.27, -1, .25), dir(-.82, -.35, .85), dir(-.20, -.09, -1), dir(-1, .035, .12))
      curl = s > 0 ? .45 : .25
      thumb = .27
    } else if (action === 'read') {
      // The angled covers lift their outside edges above the spine. Support
      // the underside with index and middle fingers and hook the thumb over.
      fromSeat = extra.hold ?? u
      goal = aim(dir(.29, -1, .16), dir(-.171, -.073, 1),
        dir(-.89, .404, -.22), dir(-.33, .35, .82))
      const page = t % 3.6
      const turn = s > 0 ? smooth(page, 2.25, 2.54) * (1 - smooth(page, 2.63, 2.98)) : 0
      curl = .48 - turn * .13
      close = .86 - turn * .16
      thumb = .86 - turn * .38
    } else if (action === 'toss') {
      const r = MathUtils.clamp(extra.reach ?? 0, 0, 1)
      goal = aim(dir(.32, -1 + .21 * r, .24 + .36 * r),
        dir(-.51, -.17 + .73 * r, .84 - .17 * r),
        dir(-.70, .71, .15), dir(-.32, .02 + .36 * r, .95))
      curl = .31 - .18 * r
      thumb = .20 - .10 * r
      close = .48 - .21 * r
    } else if (action === 'sad') {
      goal = aim(dir(.29, -1, .16), dir(-.15, -.95, .62), dir(-.92, 0, -.4))
      curl = .59
      thumb = .5
    } else if (action === 'smile') {
      goal = aim(dir(.34, -1, .02), dir(.10, -1, .29), dir(-1, 0, .28))
      curl = .34
      thumb = .35
    }
    let amount = action === 'walk' ? u * (extra.pace ?? 1) : u
    if (fromSeat !== null) {
      const blend = MathUtils.clamp(fromSeat, 0, 1)
      goal = goal.map((q, k) => seated[k].clone().slerp(q, blend))
      curl = MathUtils.lerp(.26, curl, blend)
      close = MathUtils.lerp(.94, close, blend)
      thumb = MathUtils.lerp(.29, thumb, blend)
      amount = MathUtils.clamp(extra.fold ?? (action === 'read' ? 1 : u), 0, 1)
    }
    bones.forEach((bone, k) => bone.quaternion.copy(neutral[k]).slerp(goal[k], amount))

    // Small independent changes in closure follow the wrist with a short lag.
    const relax = .42 + .055 * sin(phase - .6) + .028 * sin(3.1 * clock - s)
    const grip = MathUtils.lerp(relax, curl, amount)
    const adduct = MathUtils.lerp(.96, close, amount)
    const thumbCurl = MathUtils.lerp(.44 + .05 * sin(phase), thumb, amount)
    knuckles.quaternion.setFromAxisAngle(cupAxis, grip * .60)
    fingers.forEach(({ bone, end, bend, inward }, k) => {
      const delicate = .027 * sin(phase + k * .68) + .014 * cos(3.3 * clock + k * .24)
      const fraction = think && k === 1 ? 1 - amount : 1
      const base = k === 0 ? thumbCurl : grip * (.71 + .085 * k) * fraction
      const curlAtJoint = base + delicate * fraction
      const fold = k === 0 ? Math.min(1.42, thumbCurl * 2) : adduct * fraction
      bone.quaternion.setFromAxisAngle(bend, curlAtJoint)
      bone.quaternion.premultiply(rotate(Z, s * inward * fold))
      end.quaternion.setFromAxisAngle(bend, curlAtJoint * (k === 0 ? .54 : .34))
    })
  }

  return { shoulder, elbow, forearm, wrist, knuckles, fingers, pose }
}

export function arms(make, chest) {
  const left = limb(make, chest, 1)
  const right = limb(make, chest, -1)

  function weight(i, x, y, z, assign) {
    const d = Math.abs(x)
    if (d < .073 || y < .48 || y > .99) return false
    const inner = .126 - .053 * smooth(y, .77, .95) + .032 * (1 - smooth(y, .67, .76))
    const outer = .197 - .035 * smooth(y, .76, .94) + .055 * (1 - smooth(y, .675, .734))
    const r = MathUtils.clamp((d - inner) / (outer - inner), 0, 1)
    if (r <= 0) return false
    const arm = x > 0 ? left : right
    const { shoulder, elbow, forearm, wrist, knuckles, fingers } = arm
    // Longitudinal and transverse coordinates along the sloping bind arm.
    const along = .695 * (d - .125) - .719 * (y - .88)
    const across = .719 * (d - .125) + .695 * (y - .88)
    // Keep the folded sleeve hem round as the shoulder rises.
    const cuff = Math.min(smooth(along, .025, .108), smooth(d, inner, inner + .052))
    const collar = 1 - .79 * (1 - smooth(d, .096, .21)) * smooth(y, .865, .944)
    const amount = Math.max(cuff, .45 * r + .55 * smooth(r, 0, 1)) * collar *
      smooth(y, .48, .54) * (1 - smooth(y, .94, .99))
    if (amount < 1 || along < .132) {
      assign(i, chest, shoulder, amount)
    } else if (along < .205) {
      assign(i, shoulder, elbow, smooth(along, .132, .205))
    } else if (along < .26) {
      assign(i, elbow, forearm, smooth(along, .205, .26))
    } else if (along < .324) {
      assign(i, forearm, wrist, smooth(along, .26, .324))
    } else {
      const delta = along - .41
      const k = y > .628 && across > .026 && d > .370 ? 0 : across > .027 + .065 * delta ? 1 :
        across > .005 - .15 * delta ? 2 : across > -.022 - .44 * delta ? 3 : 4
      const { bone, end } = fingers[k]
      if (k === 0) {
        if (d > .426 && y > .646) {
          assign(i, bone, end, smooth(d, .426, .446))
        } else {
          const neck = smooth(d, .397, .426)
          const root = smooth(y, .628 + .01 * neck, .665 - .015 * neck) * smooth(along, .324, .348)
          assign(i, wrist, bone, root * smooth(across, .026, .047) * smooth(d, .370, .420))
        }
      } else if (along < .406 && !(k === 4 && along >= .393)) {
        const width = .024 * (1 - smooth(along, .373, .413))
        const edge = .027 + .065 * delta
        const thumbWeb = smooth(across, .015, .026) * (1 - smooth(along, .377, .401))
        const group = (1 - smooth(across, edge - width, edge + width)) * (1 - thumbWeb)
        assign(i, wrist, knuckles, smooth(along, .35, .393) * group)
      } else {
        const first = k === 4 ? .393 : .406
        const next = k === 4 ? .405 : .426
        if (along < next) {
          assign(i, k === 1 ? wrist : knuckles, bone, smooth(along, first, next))
        } else {
          assign(i, bone, end, smooth(along, next, k === 4 ? .415 : .444))
        }
      }
    }
    return true
  }

  function pose(action, a, t, clock = t, extra = {}) {
    left.pose(action, a, t, clock, extra)
    right.pose(action, a, t, clock, extra)
  }
  return { weight, pose }
}
