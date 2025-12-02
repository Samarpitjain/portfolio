'use client'

import { useState, useRef, useEffect } from 'react'
import { commands } from './commands'

export default function Terminal() {
  const [output, setOutput] = useState([
    { type: 'line', content: '<span style="color: #00f">saaarpit@portfolio:~$</span> <span style="color: #fff">welcome</span>' },
    { type: 'text', content: 'Hi, I\'m Samarpit Jain, a Software Developer.' },
    { type: 'text', content: '' },
    { type: 'text', content: 'Welcome to my interactive \'AI powered\' portfolio terminal!' },
    { type: 'text', content: 'Type \'help\' to see available commands.' },
    { type: 'text', content: '' }
  ])

  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const outputRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [output])

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase()

    setOutput(prev => [
      ...prev,
      {
        type: 'line',
        content: `<span style="color: #00f">samarpit@portfolio:~$</span> <span style="color: #fff">${cmd}</span>`
      }
    ])

    if (trimmedCmd === 'clear') {
      setOutput([])
      return
    }

    if (commands[trimmedCmd]) {
      const result = commands[trimmedCmd]()
      typewriterEffect(result)
    } else {
      const errorResult = [
        {
          type: 'text',
          content: `<span style="color: #f00">Command not found: ${cmd}</span>`
        },
        { type: 'text', content: "Type 'help' to see available commands." },
        { type: 'text', content: '' }
      ]
      typewriterEffect(errorResult)
    }
  }

  const typewriterEffect = (lines) => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex < lines.length) {
        setOutput(prev => [...prev, lines[currentIndex]])
        currentIndex++
      } else {
        clearInterval(interval)
      }
    }, 80)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (input.trim()) {
        executeCommand(input)
        setHistory(prev => [...prev, input])
        setHistoryIndex(-1)
      }
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const newIndex =
          historyIndex === -1
            ? history.length - 1
            : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= history.length) {
          setHistoryIndex(-1)
          setInput('')
        } else {
          setHistoryIndex(newIndex)
          setInput(history[newIndex])
        }
      }
    }
  }

  return (
    <>
      <div
        style={{
          padding: '12px 30px',
          borderBottom: '1px solid #0f0',
          fontSize: '12px',
          color: '#0f0',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          overflowX: 'auto'
        }}
      >
        help | about | projects | skills | experience | contact | education |
        certifications | leadership | sudo | clear
      </div>

      <div
        ref={outputRef}
        style={{
          flex: 1,
          padding: '20px 30px',
          overflowY: 'auto',
          fontSize: '13px',
          lineHeight: '1.5'
        }}
        onClick={() => inputRef.current?.focus()}
      >
        {output.map((item, i) => (
          item && item.content ? (
            <div
              key={i}
              style={{
                marginBottom: '5px',
                color: item.type === 'line' ? '#0f0' : '#fff'
              }}
              dangerouslySetInnerHTML={{ __html: item.content }}
            />
          ) : null
        ))}

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ color: '#00f' }}>gatere@portfolio:~$</span>
          <span style={{ color: '#fff', marginLeft: '8px' }}>{input}</span>
          <span style={{ color: '#0f0', animation: 'blink 1s infinite' }}>█</span>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            style={{
              position: 'absolute',
              left: '-9999px',
              opacity: 0
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }

        div::-webkit-scrollbar {
          width: 8px;
        }
        div::-webkit-scrollbar-track {
          background: #000;
        }
        div::-webkit-scrollbar-thumb {
          background: #0f0;
          border-radius: 4px;
        }
      `}</style>
    </>
  )
}
