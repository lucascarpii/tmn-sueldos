-- ============================================================
--  TMN Sueldos – MariaDB Schema
--  Multi-tenant Payroll SaaS – Argentina
-- ============================================================

CREATE DATABASE IF NOT EXISTS tmn_sueldos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tmn_sueldos;

-- ─── Tenants (Empresas) ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tenants (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(200) NOT NULL,
  cuit        VARCHAR(13)  NOT NULL UNIQUE,   -- formato XX-XXXXXXXX-X
  address     VARCHAR(300),
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ─── Employees ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS employees (
  id                   INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tenant_id            INT UNSIGNED NOT NULL,
  first_name           VARCHAR(100) NOT NULL,
  last_name            VARCHAR(100) NOT NULL,
  cuil                 VARCHAR(13)  NOT NULL,              -- formato XX-XXXXXXXX-X
  email                VARCHAR(200),
  phone                VARCHAR(30),
  address              VARCHAR(300),
  hire_date            DATE         NOT NULL,
  collective_agreement VARCHAR(200) DEFAULT 'General',
  base_salary          DECIMAL(12,2) NOT NULL DEFAULT 0,
  status               ENUM('active','inactive','suspended') DEFAULT 'active',
  created_at           DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at           DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_tenant_cuil (tenant_id, cuil),
  CONSTRAINT fk_emp_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Concepts (Haberes & Descuentos) ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS concepts (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tenant_id        INT UNSIGNED NOT NULL,
  code             VARCHAR(20)  NOT NULL,
  name             VARCHAR(200) NOT NULL,
  type             ENUM('remunerativo','no_remunerativo','descuento') NOT NULL,
  is_percentage    TINYINT(1)   DEFAULT 0,
  percentage_value DECIMAL(6,4),                           -- e.g. 11.00 = 11%
  is_system        TINYINT(1)   DEFAULT 0,                 -- no editable por usuario
  created_at       DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_tenant_code (tenant_id, code),
  CONSTRAINT fk_concept_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Payrolls (Cabecera de Liquidación) ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS payrolls (
  id                      INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tenant_id               INT UNSIGNED NOT NULL,
  employee_id             INT UNSIGNED NOT NULL,
  period_month            TINYINT UNSIGNED NOT NULL CHECK (period_month BETWEEN 1 AND 12),
  period_year             SMALLINT UNSIGNED NOT NULL,
  type                    ENUM('mensual','sac','vacaciones') DEFAULT 'mensual',
  status                  ENUM('draft','closed','paid') DEFAULT 'draft',
  gross_remunerative      DECIMAL(12,2) NOT NULL DEFAULT 0,
  gross_non_remunerative  DECIMAL(12,2) NOT NULL DEFAULT 0,
  total_discounts         DECIMAL(12,2) NOT NULL DEFAULT 0,
  net_salary              DECIMAL(12,2) NOT NULL DEFAULT 0,
  created_at              DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at              DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_payroll_period (tenant_id, employee_id, period_month, period_year, type),
  CONSTRAINT fk_payroll_tenant   FOREIGN KEY (tenant_id)   REFERENCES tenants(id)   ON DELETE CASCADE,
  CONSTRAINT fk_payroll_employee FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Payroll Details (Líneas de Liquidación) ────────────────────────────────
CREATE TABLE IF NOT EXISTS payroll_details (
  id                  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  payroll_id          INT UNSIGNED NOT NULL,
  concept_id          INT UNSIGNED NOT NULL,
  amount              DECIMAL(12,2) NOT NULL,
  calculation_base    DECIMAL(12,2),
  percentage_applied  DECIMAL(6,4),
  CONSTRAINT fk_detail_payroll  FOREIGN KEY (payroll_id)  REFERENCES payrolls(id) ON DELETE CASCADE,
  CONSTRAINT fk_detail_concept  FOREIGN KEY (concept_id)  REFERENCES concepts(id)
) ENGINE=InnoDB;

-- ─── Seed: Demo Tenant ──────────────────────────────────────────────────────
INSERT IGNORE INTO tenants (name, cuit, address)
VALUES ('Empresa Demo S.A.', '30-12345678-9', 'Av. Corrientes 1234, CABA');

-- ─── Seed: System Concepts (Descuentos Legales) ─────────────────────────────
INSERT IGNORE INTO concepts (tenant_id, code, name, type, is_percentage, percentage_value, is_system)
SELECT id, 'JUB',    'Jubilación',             'descuento', 1, 11.00, 1 FROM tenants WHERE cuit = '30-12345678-9';
INSERT IGNORE INTO concepts (tenant_id, code, name, type, is_percentage, percentage_value, is_system)
SELECT id, 'L19032', 'Ley 19.032 (PAMI)',       'descuento', 1,  3.00, 1 FROM tenants WHERE cuit = '30-12345678-9';
INSERT IGNORE INTO concepts (tenant_id, code, name, type, is_percentage, percentage_value, is_system)
SELECT id, 'OS',     'Obra Social',             'descuento', 1,  3.00, 1 FROM tenants WHERE cuit = '30-12345678-9';
INSERT IGNORE INTO concepts (tenant_id, code, name, type, is_percentage, percentage_value, is_system)
SELECT id, 'SB',     'Sueldo Básico',           'remunerativo', 0, NULL, 1 FROM tenants WHERE cuit = '30-12345678-9';
