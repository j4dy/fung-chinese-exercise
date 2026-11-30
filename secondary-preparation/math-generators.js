(() => {
  'use strict';

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[randInt(0, arr.length - 1)];
  }

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  function makeMcq(topic, q, correctVal, distractors, exp, formatFn = (v) => String(v)) {
    const unique = [correctVal];
    for (const d of distractors) {
      if (d !== correctVal && !unique.includes(d)) {
        unique.push(d);
      }
      if (unique.length === 4) break;
    }
    let offset = 1;
    while (unique.length < 4) {
      const candidate = typeof correctVal === 'number' ? correctVal + offset : `${correctVal} (${offset})`;
      if (!unique.includes(candidate)) unique.push(candidate);
      offset = offset > 0 ? -offset : -offset + 1;
    }

    const opts = unique.map(formatFn);
    const correctStr = opts[0];
    for (let i = opts.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return {
      topic,
      q,
      opts,
      ans: opts.indexOf(correctStr),
      exp
    };
  }

  const SEC1_GENERATORS = [
    // 1. Order of Operations (BODMAS)
    () => {
      const b = randInt(2, 6);
      const c = randInt(2, 6);
      const sum = b + c;
      const k = randInt(3, 9);
      const a = sum * k;
      const d = randInt(2, 7);
      const e = randInt(1, 10);
      const ans = k * d - e;
      return makeMcq(
        'Whole Numbers',
        `Find the value of ${a} ÷ (${b} + ${c}) × ${d} − ${e}.`,
        ans,
        [ans + e, k * (d - 1), ans + 4, Math.max(1, ans - 3)],
        `(${b} + ${c}) = ${sum}; ${a} ÷ ${sum} = ${k}; ${k} × ${d} − ${e} = ${ans}.`
      );
    },

    // 2. Factors & Multiples (LCM)
    () => {
      const pairs = [
        [4, 6, 12],
        [6, 8, 24],
        [6, 9, 18],
        [8, 12, 24],
        [9, 12, 36],
        [10, 15, 30],
        [12, 15, 60]
      ];
      const [a, b, lcm] = pick(pairs);
      return makeMcq(
        'Factors & Multiples',
        `Two bells ring every ${a} minutes and ${b} minutes respectively. If they ring together at 9:00 a.m., after how many minutes will they next ring together?`,
        lcm,
        [a * b, a + b, lcm * 2, Math.max(2, lcm - a)],
        `Find the Lowest Common Multiple (LCM) of ${a} and ${b}, which is ${lcm} minutes.`,
        (v) => `${v} min`
      );
    },

    // 3. Fractions: Addition of unlike fractions
    () => {
      const choices = [
        { a: '1/2', b: '1/4', ans: '3/4', wrong: ['2/6', '1/3', '5/8'], exp: '1/2 + 1/4 = 2/4 + 1/4 = 3/4.' },
        { a: '2/3', b: '1/6', ans: '5/6', wrong: ['3/9', '1/2', '7/6'], exp: '2/3 + 1/6 = 4/6 + 1/6 = 5/6.' },
        { a: '3/4', b: '1/8', ans: '7/8', wrong: ['4/12', '5/8', '9/8'], exp: '3/4 + 1/8 = 6/8 + 1/8 = 7/8.' },
        { a: '2/5', b: '3/10', ans: '7/10', wrong: ['5/15', '1/2', '9/10'], exp: '2/5 + 3/10 = 4/10 + 3/10 = 7/10.' },
        { a: '5/6', b: '1/12', ans: '11/12', wrong: ['6/18', '3/4', '7/12'], exp: '5/6 + 1/12 = 10/12 + 1/12 = 11/12.' }
      ];
      const item = pick(choices);
      return makeMcq(
        'Fractions',
        `What is ${item.a} + ${item.b}?`,
        item.ans,
        item.wrong,
        item.exp
      );
    },

    // 4. Fractions: Fraction of a quantity / reverse
    () => {
      const den = pick([3, 4, 5, 7, 8]);
      const num = randInt(2, den - 1);
      const unit = randInt(4, 12);
      const part = num * unit;
      const whole = den * unit;
      return makeMcq(
        'Fractions',
        `${num}/${den} of a number is ${part}. What is the number?`,
        whole,
        [whole - unit, whole + unit, part * den, Math.round(part * num)],
        `${num} units = ${part} → 1 unit = ${unit} → ${den} units = ${whole}.`
      );
    },

    // 5. Fractions: Remainder problem
    () => {
      const spendNum = pick([1, 2, 3]);
      const spendDen = spendNum + pick([2, 3]);
      const remFracNum = spendDen - spendNum;
      const unit = randInt(5, 15);
      const total = spendDen * unit;
      const left = remFracNum * unit;
      return makeMcq(
        'Fractions',
        `Mei had $${total}. She spent ${spendNum}/${spendDen} of it on books and saved the rest. How much did she save?`,
        left,
        [spendNum * unit, total - unit, left + unit, left - unit],
        `Saved fraction = ${remFracNum}/${spendDen}. (${remFracNum}/${spendDen}) × $${total} = $${left}.`,
        (v) => `$${v}`
      );
    },

    // 6. Decimals: Fraction to decimal
    () => {
      const items = [
        { f: '1/8', d: '0.125', w: ['0.18', '0.25', '0.15'] },
        { f: '3/8', d: '0.375', w: ['0.38', '0.35', '0.325'] },
        { f: '5/8', d: '0.625', w: ['0.58', '0.65', '0.675'] },
        { f: '7/8', d: '0.875', w: ['0.78', '0.85', '0.825'] },
        { f: '3/5', d: '0.6', w: ['0.35', '0.5', '0.75'] },
        { f: '4/5', d: '0.8', w: ['0.45', '0.85', '0.75'] }
      ];
      const it = pick(items);
      const whole = randInt(1, 4);
      const ans = `${whole}.${it.d.split('.')[1]}`;
      const wrong = it.w.map((x) => `${whole}.${x.split('.')[1]}`);
      return makeMcq(
        'Decimals',
        `Express ${whole} ${it.f} as a decimal.`,
        ans,
        wrong,
        `${it.f} = ${it.d}, so ${whole} ${it.f} = ${ans}.`
      );
    },

    // 7. Decimals: Multiplying/dividing by 10, 100, 1000
    () => {
      const base = (randInt(12, 89) / 100).toFixed(2);
      const mult = pick([10, 100, 1000]);
      const ans = Number((Number(base) * mult).toFixed(2));
      return makeMcq(
        'Decimals',
        `Find the value of ${base} × ${mult}.`,
        ans,
        [Number((ans / 10).toFixed(2)), Number((ans * 10).toFixed(2)), Number((Number(base) * 2).toFixed(2))],
        `Multiplying by ${mult} shifts the decimal point ${String(mult).length - 1} place(s) to the right → ${ans}.`
      );
    },

    // 8. Percentage: Discount
    () => {
      const price = pick([40, 50, 60, 80, 120, 150, 200]);
      const disc = pick([10, 15, 20, 25, 30]);
      const discAmt = (price * disc) / 100;
      const ans = price - discAmt;
      return makeMcq(
        'Percentage',
        `A jacket originally costs $${price}. During a sale, a ${disc}% discount is given. What is the sale price?`,
        ans,
        [price - disc, discAmt, price + discAmt, ans - 5],
        `${disc}% of $${price} = $${discAmt}. Sale price = $${price} − $${discAmt} = $${ans}.`,
        (v) => `$${v}`
      );
    },

    // 9. Percentage: Finding 100% from a given %
    () => {
      const pct = pick([20, 25, 40, 60, 75, 80]);
      const total = pick([40, 50, 60, 80, 100, 120, 160, 200]);
      const part = (pct * total) / 100;
      if (!Number.isInteger(part)) {
        return makeMcq(
          'Percentage',
          `25% of a number is 18. What is the number?`,
          72,
          [54, 60, 80, 90],
          `25% = 1/4, so 100% = 18 × 4 = 72.`
        );
      }
      return makeMcq(
        'Percentage',
        `${pct}% of the pupils in a club are boys. If there are ${part} boys, how many pupils are in the club altogether?`,
        total,
        [total - part, part * 2, total + 20, Math.round(total * 0.8)],
        `${pct}% = ${part} → 100% = (${part} ÷ ${pct}) × 100 = ${total}.`
      );
    },

    // 10. Percentage: GST / Increase
    () => {
      const price = pick([50, 80, 100, 120, 150, 200]);
      const gst = 9;
      const tax = Number(((price * gst) / 100).toFixed(2));
      const ans = (price + tax).toFixed(2);
      return makeMcq(
        'Percentage',
        `A headphones set costs $${price} before ${gst}% GST. What is the total price including GST?`,
        ans,
        [(price + gst).toFixed(2), (price + tax + 1).toFixed(2), (price - tax).toFixed(2)],
        `${gst}% of $${price} = $${tax.toFixed(2)}. Total = $${price} + $${tax.toFixed(2)} = $${ans}.`,
        (v) => `$${v}`
      );
    },

    // 11. Ratio: Difference / Sum
    () => {
      const r1 = randInt(2, 4);
      const r2 = r1 + randInt(1, 3);
      const unit = randInt(4, 10);
      const diff = (r2 - r1) * unit;
      const total = (r1 + r2) * unit;
      return makeMcq(
        'Ratio',
        `The ratio of red beads to blue beads is ${r1} : ${r2}. There are ${diff} more blue beads than red beads. How many beads are there altogether?`,
        total,
        [r1 * unit, r2 * unit, total + unit, total - unit],
        `Difference = ${r2} − ${r1} = ${r2 - r1} unit(s) = ${diff} → 1 unit = ${unit}. Total = ${r1 + r2} units = ${total}.`
      );
    },

    // 12. Ratio: 3-Quantity Ratio (Repeated Identity)
    () => {
      const a = randInt(2, 4);
      const b = randInt(3, 5);
      const c = randInt(2, 5);
      const g = gcd(a, c);
      const ansA = a / g;
      const ansC = c / g;
      return makeMcq(
        'Ratio',
        `The ratio of Ali's stickers to Ben's stickers is ${a} : ${b}. The ratio of Ben's stickers to Carl's stickers is ${b} : ${c}. Find the ratio of Ali's stickers to Carl's stickers in simplest form.`,
        `${ansA} : ${ansC}`,
        [`${ansC} : ${ansA}`, `${a} : ${b}`, `${b} : ${c}`, `${ansA + 1} : ${ansC}`],
        `Since Ben's units (${b}) are already the same, Ali : Carl = ${a} : ${c} = ${ansA} : ${ansC}.`
      );
    },

    // 13. Ratio: Unchanged Total
    () => {
      const unit = randInt(5, 12);
      const aStart = 5 * unit;
      const bStart = 3 * unit;
      const total = aStart + bStart; // 8 units
      const aEnd = 2 * unit; // 1:3 of 8 units -> 2:6
      const given = aStart - aEnd;
      return makeMcq(
        'Ratio',
        `Sam had $${aStart} and Tim had $${bStart}. After Sam gave some money to Tim, Tim had 3 times as much money as Sam. How much did Sam give Tim?`,
        given,
        [given - unit, given + unit, aEnd, unit],
        `Total = $${total} (unchanged). At the end, 4 units = $${total} → Sam (1 unit) = $${aEnd}. Sam gave $${aStart} − $${aEnd} = $${given}.`,
        (v) => `$${v}`
      );
    },

    // 14. Average: Find missing number
    () => {
      const avg = randInt(18, 35);
      const total = avg * 4;
      const n1 = avg - randInt(3, 8);
      const n2 = avg + randInt(2, 7);
      const n3 = avg - randInt(1, 5);
      const n4 = total - (n1 + n2 + n3);
      return makeMcq(
        'Average',
        `The average of 4 numbers is ${avg}. Three of the numbers are ${n1}, ${n2}, and ${n3}. What is the fourth number?`,
        n4,
        [n4 + 4, n4 - 4, avg, total - n1 - n2],
        `Total = ${avg} × 4 = ${total}. Fourth number = ${total} − (${n1} + ${n2} + ${n3}) = ${n4}.`
      );
    },

    // 15. Average: Change when one number is added
    () => {
      const oldAvg = randInt(15, 28);
      const count = 4;
      const newNum = oldAvg + 5 * randInt(1, 3);
      const newAvg = (oldAvg * count + newNum) / (count + 1);
      return makeMcq(
        'Average',
        `The average mass of 4 parcels is ${oldAvg} kg. A 5th parcel of mass ${newNum} kg is added. What is the new average mass of the 5 parcels?`,
        newAvg,
        [oldAvg + 1, newAvg + 2, newAvg - 1, Math.round((oldAvg + newNum) / 2)],
        `New total = (${oldAvg} × 4) + ${newNum} = ${oldAvg * 4 + newNum} kg. New average = ${oldAvg * 4 + newNum} ÷ 5 = ${newAvg} kg.`,
        (v) => `${v} kg`
      );
    },

    // 16. Speed: Distance / Time
    () => {
      const speed = pick([40, 50, 60, 70, 80, 90]);
      const hours = pick([1.5, 2, 2.5, 3]);
      const dist = speed * hours;
      return makeMcq(
        'Speed',
        `A car travels ${dist} km in ${hours} hours. What is its average speed?`,
        speed,
        [speed - 10, speed + 10, Math.round(dist / 2), speed + 5],
        `Speed = Distance ÷ Time = ${dist} ÷ ${hours} = ${speed} km/h.`,
        (v) => `${v} km/h`
      );
    },

    // 17. Rate: Combined work rate
    () => {
      const rA = randInt(12, 25);
      const rB = randInt(10, 20);
      const tA = pick([2, 3]);
      const tB = pick([2, 4]);
      const mins = randInt(4, 7);
      const ans = (rA + rB) * mins;
      return makeMcq(
        'Rate',
        `Machine A prints ${rA * tA} pages in ${tA} min. Machine B prints ${rB * tB} pages in ${tB} min. Working together, how many pages do they print in ${mins} min?`,
        ans,
        [ans - rA, ans + rB, (rA + rB) * (mins - 1), rA * mins],
        `Rate A = ${rA}/min, Rate B = ${rB}/min. Combined = ${rA + rB}/min × ${mins} min = ${ans} pages.`
      );
    },

    // 18. Time Duration
    () => {
      const startH = randInt(7, 9);
      const startM = pick([15, 25, 35, 40, 45]);
      const addH = randInt(1, 2);
      const addM = pick([20, 30, 35, 45]);
      let endH = startH + addH;
      let endM = startM + addM;
      if (endM >= 60) {
        endH += 1;
        endM -= 60;
      }
      const pad = (n) => String(n).padStart(2, '0');
      const ans = `${addH} h ${addM} min`;
      return makeMcq(
        'Time',
        `A train left Station A at ${startH}:${pad(startM)} a.m. and reached Station B at ${endH}:${pad(endM)} a.m. How long was the journey?`,
        ans,
        [`${addH} h ${Math.max(10, addM - 10)} min`, `${addH + 1} h ${addM} min`, `${addH} h ${addM + 10} min`],
        `From ${startH}:${pad(startM)} to ${endH}:${pad(endM)} is ${addH} h ${addM} min.`
      );
    },

    // 19. Algebra: Evaluate expression
    () => {
      const m = randInt(3, 7);
      const y = randInt(4, 9);
      const k = randInt(2, 12);
      const ans = m * y - k;
      return makeMcq(
        'Algebra',
        `Find the value of ${m}y − ${k} when y = ${y}.`,
        ans,
        [ans + k, m * y + k, ans - m, m + y - k],
        `${m}(${y}) − ${k} = ${m * y} − ${k} = ${ans}.`
      );
    },

    // 20. Algebra: Simplify linear expression
    () => {
      const a1 = randInt(4, 9);
      const a2 = randInt(1, a1 - 2);
      const c1 = randInt(2, 8);
      const c2 = randInt(2, 8);
      const coeff = a1 - a2;
      const constSum = c1 + c2;
      const ans = `${coeff}a + ${constSum}`;
      return makeMcq(
        'Algebra',
        `Simplify: ${a1}a + ${c1} − ${a2}a + ${c2}`,
        ans,
        [`${a1 + a2}a + ${constSum}`, `${coeff}a + ${Math.abs(c1 - c2) + 1}`, `${coeff + constSum}a`],
        `(${a1}a − ${a2}a) + (${c1} + ${c2}) = ${ans}.`
      );
    },

    // 21. Algebra: Solve equation
    () => {
      const m = randInt(2, 6);
      const x = randInt(3, 12);
      const c = randInt(3, 11);
      const rhs = m * x + c;
      return makeMcq(
        'Algebra',
        `If ${m}x + ${c} = ${rhs}, find the value of x.`,
        x,
        [x + 1, x - 1, x + 2, Math.round((rhs + c) / m)],
        `${m}x = ${rhs} − ${c} = ${m * x} → x = ${x}.`
      );
    },

    // 22. Geometry: Angles on a straight line
    () => {
      const x = randInt(25, 50);
      const known = 180 - 3 * x;
      return makeMcq(
        'Geometry',
        `Three angles on a straight line are x°, 2x°, and ${known}°. Find x.`,
        x,
        [x + 10, x - 5, 180 - known, Math.round((180 - known) / 2)],
        `x + 2x + ${known} = 180 → 3x = ${180 - known} → x = ${x}.`,
        (v) => `${v}°`
      );
    },

    // 23. Geometry: Isosceles Triangle Angles
    () => {
      const apex = pick([36, 40, 48, 54, 68, 72, 80]);
      const base = (180 - apex) / 2;
      return makeMcq(
        'Geometry',
        `In triangle ABC, AB = AC and ∠BAC = ${apex}°. Find ∠ABC.`,
        base,
        [apex, 180 - apex, base - 5, base + 6],
        `Since AB = AC, ∠ABC = ∠ACB = (180° − ${apex}°) ÷ 2 = ${base}°.`,
        (v) => `${v}°`
      );
    },

    // 24. Geometry: Parallelogram / Rhombus angles
    () => {
      const a = randInt(52, 78);
      const b = 180 - a;
      return makeMcq(
        'Geometry',
        `PQRS is a parallelogram. If ∠PQR = ${a}°, find ∠QRS.`,
        b,
        [a, 90 - (a - 50), 360 - a, b - 10],
        `Adjacent angles between parallel lines in a parallelogram add up to 180°: 180° − ${a}° = ${b}°.`,
        (v) => `${v}°`
      );
    },

    // 25. Measurement: Rectangle Perimeter → Area
    () => {
      const l = randInt(10, 20);
      const b = randInt(5, l - 2);
      const perim = 2 * (l + b);
      const area = l * b;
      return makeMcq(
        'Area & Perimeter',
        `The perimeter of a rectangle is ${perim} cm. Its length is ${l} cm. What is its area?`,
        area,
        [l * (perim - l), area - l, area + l, perim * 2],
        `Length + Breadth = ${perim} ÷ 2 = ${l + b} cm. Breadth = ${b} cm. Area = ${l} × ${b} = ${area} cm².`,
        (v) => `${v} cm²`
      );
    },

    // 26. Measurement: Circle Area / Circumference (π = 22/7)
    () => {
      const r = pick([7, 14]);
      const isArea = Math.random() < 0.5;
      if (isArea) {
        const area = (22 / 7) * r * r;
        return makeMcq(
          'Circles',
          `A circle has a radius of ${r} cm. Find its area. (Take π = 22/7)`,
          area,
          [(22 / 7) * 2 * r, area / 2, r * r, area + 22],
          `Area = πr² = (22/7) × ${r} × ${r} = ${area} cm².`,
          (v) => `${v} cm²`
        );
      }
      const circ = (22 / 7) * 2 * r;
      return makeMcq(
        'Circles',
        `A circle has a radius of ${r} cm. Find its circumference. (Take π = 22/7)`,
        circ,
        [circ / 2, (22 / 7) * r * r, circ + 14, circ - 14],
        `Circumference = 2πr = 2 × (22/7) × ${r} = ${circ} cm.`,
        (v) => `${v} cm`
      );
    },

    // 27. Measurement: Volume of Cuboid Tank
    () => {
      const l = pick([20, 25, 30]);
      const b = pick([10, 15, 20]);
      const h = pick([12, 15, 18, 24]);
      const fracNum = pick([2, 3]);
      const fracDen = fracNum === 2 ? 3 : 4;
      const volCm3 = l * b * h * (fracNum / fracDen);
      const litres = volCm3 / 1000;
      return makeMcq(
        'Volume',
        `A tank measuring ${l} cm by ${b} cm by ${h} cm is ${fracNum}/${fracDen} filled with water. How many litres of water are in the tank?`,
        litres,
        [(l * b * h) / 1000, litres + 1.5, litres * 2, Math.max(0.5, litres - 1)],
        `Total volume = ${l * b * h} cm³. Water = (${fracNum}/${fracDen}) × ${l * b * h} = ${volCm3} cm³ = ${litres} L.`,
        (v) => `${v} L`
      );
    },

    // 28. Data / Pie Chart
    () => {
      const total = pick([80, 120, 160, 200]);
      const p1 = pick([25, 30, 35]);
      const p2 = pick([20, 25]);
      const p3 = 100 - p1 - p2;
      const ans = (p3 * total) / 100;
      return makeMcq(
        'Data & Pie Charts',
        `A pie chart shows the favourite sports of ${total} pupils: ${p1}% chose Swimming, ${p2}% chose Badminton, and the rest chose Football. How many pupils chose Football?`,
        ans,
        [p3, (p1 * total) / 100, (p2 * total) / 100, ans + 10],
        `Football = 100% − ${p1}% − ${p2}% = ${p3}%. (${p3}/100) × ${total} = ${ans} pupils.`
      );
    },

    // 29. PSLE Heuristic: Assumption Method (2-wheel & 4-wheel / Chickens & Rabbits)
    () => {
      const bikes = randInt(4, 10);
      const cars = randInt(4, 10);
      const totalVeh = bikes + cars;
      const totalWheels = bikes * 2 + cars * 4;
      return makeMcq(
        'Problem Heuristics',
        `There are ${totalVeh} motorcycles (2 wheels) and cars (4 wheels) in a carpark, with ${totalWheels} wheels altogether. How many cars are there?`,
        cars,
        [bikes, cars + 2, Math.max(1, cars - 2), totalVeh - 2],
        `Assume all ${totalVeh} are motorcycles: ${totalVeh * 2} wheels. Extra wheels = ${totalWheels} − ${totalVeh * 2} = ${totalWheels - totalVeh * 2}. Cars = ${totalWheels - totalVeh * 2} ÷ 2 = ${cars}.`
      );
    },

    // 30. Number Pattern
    () => {
      const start = randInt(2, 7);
      const step0 = randInt(2, 4);
      const seq = [start];
      let diff = step0;
      for (let i = 0; i < 4; i += 1) {
        seq.push(seq[seq.length - 1] + diff);
        diff += 2;
      }
      const next = seq[seq.length - 1] + diff;
      return makeMcq(
        'Patterns',
        `What is the next number in the pattern: ${seq.join(', ')}, ___ ?`,
        next,
        [next - 2, next + 2, next + 4, seq[seq.length - 1] + diff - 1],
        `The differences increase by 2 each step (next difference is +${diff}), so ${seq[seq.length - 1]} + ${diff} = ${next}.`
      );
    }
  ];

  window.SPERS_MATH_GENERATORS = {
    'sec1-entry': SEC1_GENERATORS
  };
})();
