import { useState } from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete, onEdit }) {
  const [filter, setFilter] = useState('all')

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodos = todos.filter((t) => !t.completed).length

  return (
    <div className="todo-list">
      <ul>
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </ul>
      {todos.length > 0 && (
        <div className="todo-footer">
          <span>{activeTodos} item{activeTodos !== 1 ? 's' : ''} left</span>
          <div className="filters">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={filter === 'active' ? 'active' : ''}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              className={filter === 'completed' ? 'active' : ''}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TodoList
