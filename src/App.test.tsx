import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'

import { App } from './App'
import { i18n } from './shared/i18n'

describe('App', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('ru'))
  })

  it('renders the owner and the project log', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Андрей Григорьев' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Проекты' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Платформа скважинных данных' })).toBeInTheDocument()
  })

  it('switches the interface to English', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Andrey Grigorev' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
  })

  it('filters the log by technology and stores it in the URL', async () => {
    const user = userEvent.setup()
    render(<App />)
    const interval = screen.getByRole('article', { name: 'Корпоративный UI-кит' })
    await user.click(within(interval).getByRole('button', { name: 'Storybook' }))

    expect(window.location.search).toBe('?tech=storybook')
    expect(interval).toHaveAttribute('data-match', 'true')
    expect(screen.getByRole('article', { name: 'Шалом Байит' })).toHaveAttribute(
      'data-match',
      'false',
    )

    await user.click(screen.getByRole('button', { name: 'Сбросить фильтр' }))
    expect(window.location.search).toBe('')
  })

  it('opens a core panel with what was done', async () => {
    const user = userEvent.setup()
    render(<App />)
    const interval = screen.getByRole('article', { name: 'Логистика оборудования и заявок' })
    const toggle = within(interval).getByRole('button', { name: 'Открыть керн' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(within(interval).getByRole('button', { name: 'Свернуть керн' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(window.location.search).toBe('?project=equipment-logistics')
  })

  it('toggles the theme', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Включить тёмную тему' }))
    expect(document.documentElement.dataset['theme']).toBe('dark')
    expect(screen.getByRole('button', { name: 'Включить светлую тему' })).toBeInTheDocument()
  })
})
