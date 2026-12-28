import{F as e}from"./src-Cc4PAdXT.js";function t(e){if(!Number.isFinite(e))throw RangeError(`angle must be finite`);let t=String(e);return t.includes(`e`)?t.split(`e`)[0].includes(`.`)||(t=t.replace(`e`,`.0e`)):t.includes(`.`)||(t+=`.0`),t}function n(t){let n=e(t,{maxQubits:24,maxGates:1e4});if(n.length)throw Error(`Invalid circuit: ${n[0].message} (gate ${n[0].index})`)}function r(e){return e.gates.some(e=>e.op===`measure`)}function i(e){let n=e.targets;switch(e.op){case`cx`:return`cx q[${n[0]}], q[${n[1]}];`;case`rx`:case`ry`:case`rz`:return`${e.op}(${t(e.theta)}) q[${n[0]}];`;default:return`${e.op} q[${n[0]}];`}}function a(e){n(e);let t=[`OPENQASM 2.0;`,`include "qelib1.inc";`,`qreg q[${e.nQubits}];`];r(e)&&t.push(`creg c[${e.nQubits}];`);for(let n of e.gates)t.push(n.op===`measure`?`measure q[${n.targets[0]}] -> c[${n.targets[0]}];`:i(n));return t.join(`
`)+`
`}function o(e){n(e);let t=[`OPENQASM 3.0;`,`include "stdgates.inc";`,`qubit[${e.nQubits}] q;`];r(e)&&t.push(`bit[${e.nQubits}] c;`);for(let n of e.gates)t.push(n.op===`measure`?`c[${n.targets[0]}] = measure q[${n.targets[0]}];`:i(n));return t.join(`
`)+`
`}function s(e){n(e);let r=[];for(let n of e.gates){let e=n.targets;switch(n.op){case`measure`:r.push(`# measure q[${e[0]}] (probabilities below are for the state before measurement)`);break;case`cx`:r.push(`state = apply_cx(state, ${e[0]}, ${e[1]})`);break;case`rx`:case`ry`:case`rz`:r.push(`state = apply_1q(state, ${n.op.toUpperCase()}(${t(n.theta)}), ${e[0]})`);break;default:r.push(`state = apply_1q(state, ${n.op.toUpperCase()}, ${e[0]})`)}}return`#!/usr/bin/env python3
"""Exported from Quantum ML (educational simulator). Requires: numpy.
Qubit 0 is the least significant bit of the basis index (Qiskit convention)."""
import numpy as np

N_QUBITS = ${e.nQubits}

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)


def RX(t):
    c, s = np.cos(t / 2), np.sin(t / 2)
    return np.array([[c, -1j * s], [-1j * s, c]], dtype=complex)


def RY(t):
    c, s = np.cos(t / 2), np.sin(t / 2)
    return np.array([[c, -s], [s, c]], dtype=complex)


def RZ(t):
    return np.array([[np.exp(-0.5j * t), 0], [0, np.exp(0.5j * t)]], dtype=complex)


def apply_1q(state, m, q):
    # view the state as (high bits, qubit q, low bits) and contract the middle axis
    psi = state.reshape(2 ** (N_QUBITS - q - 1), 2, 2 ** q)
    return np.einsum("ab,ibj->iaj", m, psi).reshape(-1)


def apply_cx(state, control, target):
    out = state.copy()
    idx = np.arange(state.size)
    sel = ((idx >> control) & 1 == 1) & ((idx >> target) & 1 == 0)
    i = idx[sel]
    j = i | (1 << target)
    out[i], out[j] = state[j], state[i]
    return out


state = np.zeros(2 ** N_QUBITS, dtype=complex)
state[0] = 1.0
${r.join(`
`)}

probs = np.abs(state) ** 2
for i, p in enumerate(probs):
    print(format(i, "0%db" % N_QUBITS), repr(float(p)))
`}var c=[`Supported operations: H, X, Y, Z, RX, RY, RZ (angles in radians), CNOT (cx) and measurement.`,`OpenQASM 2.0 output uses qelib1.inc and was cross-checked by loading it with qiskit.qasm2.loads and comparing statevector probabilities.`,`OpenQASM 3.0 output uses stdgates.inc; see docs/status/engine.md for whether it was verified with qiskit.qasm3 in this build.`,`The Python export needs only NumPy and prints exact statevector probabilities (no sampling); it was executed in tests and matched the engine to 1e-9.`,`Measurements are exported as measure statements in QASM. In the Python export they are comments: the printed probabilities are those of the state just before measurement. Mid-circuit measurement and classical control are not supported.`,`Noise settings (depolarizing, readout error) are not exported; they exist only in the in-browser density-matrix simulator.`,`Qubit order: qubit 0 is the least significant bit; bitstrings are printed with qubit n-1 first, as Qiskit does.`,`No hardware submission happens from this site. Exported files are simulations until you run them on a provider yourself.`];export{o as i,s as n,a as r,c as t};