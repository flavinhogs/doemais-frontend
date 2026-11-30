
import { Component, inject, signal } from '@angular/core';
import { CampanhaService } from './services/campanha.service';
import { InscricaoService } from './services/inscricao.service';
import { Campanha, NovaCampanha } from './models/campanha';
import { Inscricao } from './models/inscricao';


@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private campanhaService = inject(CampanhaService);
  private inscricaoService = inject(InscricaoService);
  popupSucesso = signal(false);
  popupCampanhaSucesso = signal(false);
  campanhas = signal<Campanha[]>([]);
  carregando = signal(true);
  erro = signal(false);
  inscricoes = signal<Inscricao[]>([]);
  carregandoInscricoes = signal(false);
  novaCampanhaAberta = signal(false);
  editandoCampanha = signal(false);
  confirmacaoExclusaoAberta = signal(false);
  mensagemErroExclusao = signal('');
  campanhaParaExcluir = signal<Campanha | null>(null);
  salvandoCampanha = signal(false);
  nomeCampanha = signal('');
  descricaoCampanha = signal('');
  localCampanha = signal('');
  dataCampanha = signal('');
  horarioCampanha = signal('');
  vagasCampanha = signal(50);  
  campanhaSelecionada = signal<Campanha | null>(null);
  nome = signal('');
  email = signal('');
  telefone = signal('');
  painelAdminAberto = signal(false);
  enviando = signal(false);
  mensagemInscricao = signal('');
  popupErroAberto = signal(false);
  mensagemPopupErro = signal('');

  abrirCampanha(campanha: Campanha): void {
    this.campanhaSelecionada.set(campanha);
    this.mensagemInscricao.set('');
  }

  voltarParaCampanhas(): void {
    this.campanhaSelecionada.set(null);
  }
  
  fecharPopup(): void {
  this.popupSucesso.set(false);
}

fecharPopupCampanha(): void {
  this.popupCampanhaSucesso.set(false);
}

abrirPopupErro(mensagem: string): void {
  this.mensagemPopupErro.set(mensagem);
  this.popupErroAberto.set(true);
}

fecharPopupErro(): void {
  this.popupErroAberto.set(false);
  this.mensagemPopupErro.set('');
}

carregarInscricoes(): void {
  this.carregandoInscricoes.set(true);

  this.inscricaoService.listar().subscribe({
    next: (dados) => {
      this.inscricoes.set(dados);
      this.carregandoInscricoes.set(false);
    },
    error: (error) => {
      console.error('Erro ao carregar inscrições:', error);
      this.carregandoInscricoes.set(false);
    }
  });
}
abrirPainelAdmin(): void {
  this.painelAdminAberto.set(true);
  this.carregarInscricoes();
}

fecharPainelAdmin(): void {
  this.painelAdminAberto.set(false);
}

abrirFormularioCampanha(): void {
  this.editandoCampanha.set(false);
  this.campanhaSelecionada.set(null);
  this.limparFormularioCampanha();
  this.novaCampanhaAberta.set(true);
}

fecharFormularioCampanha(): void {
  this.novaCampanhaAberta.set(false);
  this.editandoCampanha.set(false);
  this.campanhaSelecionada.set(null);
  this.limparFormularioCampanha();
  
}

editarCampanha(campanha: Campanha): void {
  this.campanhaSelecionada.set(campanha);
  this.nomeCampanha.set(campanha.nome);
  this.descricaoCampanha.set(campanha.descricao);
  this.localCampanha.set(campanha.local);
  this.dataCampanha.set(campanha.data);
  this.horarioCampanha.set(campanha.horario);
  this.vagasCampanha.set(campanha.vagas);

  this.editandoCampanha.set(true);
  this.novaCampanhaAberta.set(true);
}

abrirConfirmacaoExclusao(campanha: Campanha): void {
  this.campanhaParaExcluir.set(campanha);
  this.mensagemErroExclusao.set('');
  this.confirmacaoExclusaoAberta.set(true);
  
}

cancelarExclusao(): void {
  this.confirmacaoExclusaoAberta.set(false);
  this.campanhaParaExcluir.set(null);
}

confirmarExclusao(): void {
  const campanha = this.campanhaParaExcluir();

  if (!campanha) {
    return;
  }

  this.campanhaService.excluir(campanha.id).subscribe({
    next: () => {
      this.campanhas.update(lista =>
        lista.filter(item => item.id !== campanha.id)
      );

      this.cancelarExclusao();
    },
    error: (erro) => {
  console.error(erro);

  if (erro.status === 409) {
    this.mensagemErroExclusao.set(
      'Não é possível excluir esta campanha porque existem inscrições vinculadas a ela.'
    );
  } else {
    this.mensagemErroExclusao.set(
      'Ocorreu um erro ao tentar excluir a campanha.'
    );
  }
}
  });
}

salvarEdicaoCampanha(): void {
  const selecionada = this.campanhaSelecionada();

  if (!selecionada) {
    return;
  }

  const campanhaAtualizada: Campanha = {
    id: selecionada.id,
    nome: this.nomeCampanha(),
    descricao: this.descricaoCampanha(),
    local: this.localCampanha(),
    data: this.dataCampanha(),
    horario: this.horarioCampanha(),
    vagas: this.vagasCampanha()
  };

  this.salvandoCampanha.set(true);

  this.campanhaService.atualizar(
    selecionada.id,
    campanhaAtualizada
  ).subscribe({
    next: () => {
      this.campanhaService.listarCampanhas().subscribe({
        next: (dados) => {
          this.campanhas.set(dados);
          this.novaCampanhaAberta.set(false);
          this.editandoCampanha.set(false);
          this.campanhaSelecionada.set(null);
          this.limparFormularioCampanha();
          this.salvandoCampanha.set(false);
        },
        error: (erro) => {
          console.error('Erro ao atualizar lista:', erro);
          this.salvandoCampanha.set(false);
        }
      });
    },
    error: (erro) => {
  console.error('Erro ao atualizar campanha:', erro);

  if (erro.status === 409) {
    this.abrirPopupErro(
      'Não é possível reduzir as vagas para um número inferior à quantidade de inscrições já realizadas.'
    );
  } else {
    this.abrirPopupErro(
      'Não foi possível atualizar a campanha. Tente novamente.'
    );
  }

  this.salvandoCampanha.set(false);
}
  });
}

salvarFormularioCampanha(event: SubmitEvent): void {
  event.preventDefault();

  if (this.editandoCampanha()) {
    this.salvarEdicaoCampanha();
  } else {
    this.salvarCampanha(event);
  }
}


salvarCampanha(event: SubmitEvent): void {
  event.preventDefault();

  const campanha: NovaCampanha = {
    nome: this.nomeCampanha(),
    descricao: this.descricaoCampanha(),
    local: this.localCampanha(),
    data: this.dataCampanha(),
    horario: this.horarioCampanha(),
    vagas: this.vagasCampanha()
  };

  this.salvandoCampanha.set(true);

  this.campanhaService.cadastrar(campanha).subscribe({
    next: () => {
      this.campanhaService.listarCampanhas().subscribe({
        next: (dados) => {
          this.campanhas.set(dados);
          this.novaCampanhaAberta.set(false);
          this.limparFormularioCampanha();
          this.popupCampanhaSucesso.set(true);
          console.log('Popup de campanha ativado:', this.popupCampanhaSucesso());
          this.salvandoCampanha.set(false);
        },
        error: (error) => {
  console.error('Erro ao atualizar a lista de campanhas:', error);

  this.abrirPopupErro(
  'Campanha cadastrada, mas não foi possível atualizar a lista. Tente recarregar a página.'
);

  this.salvandoCampanha.set(false);
}
      });
    },
    error: (error) => {
  console.error('Erro ao cadastrar campanha:', error);

  this.abrirPopupErro(
  'Não foi possível cadastrar a campanha. Verifique os dados e tente novamente.'
);

  this.salvandoCampanha.set(false);
}
  });
}

limparFormularioCampanha(): void {
  this.nomeCampanha.set('');
  this.descricaoCampanha.set('');
  this.localCampanha.set('');
  this.dataCampanha.set('');
  this.horarioCampanha.set('');
  this.vagasCampanha.set(50);
}
  enviarInscricao(event: SubmitEvent): void {
    event.preventDefault();

    const campanha = this.campanhaSelecionada();

    if (!campanha) {
      return;
    }

    const inscricao: Inscricao = {
      nome: this.nome(),
      email: this.email(),
      telefone: this.telefone(),
      campanha: {
        id: campanha.id
      }
    };

    this.enviando.set(true);
    this.mensagemInscricao.set('');

    this.inscricaoService.cadastrar(inscricao).subscribe({
      next: () => {
  this.popupSucesso.set(true);

  this.nome.set('');
  this.email.set('');
  this.telefone.set('');
  this.enviando.set(false);
  
},

      error: (error) => {
        console.error('Erro ao realizar inscrição:', error);

        if (error.status === 409) {
          this.mensagemInscricao.set(
            'Não há mais vagas disponíveis nesta campanha.'
          );
        } else {
          this.mensagemInscricao.set(
            'Não foi possível realizar sua inscrição. Tente novamente.'
          );
        }

        this.enviando.set(false);
      }
    });
  }

  constructor() {
    this.campanhaService.listarCampanhas().subscribe({
      next: (dados) => {
        console.log('Campanhas recebidas:', dados);
        this.campanhas.set(dados);
        this.carregando.set(false);
      },
      error: (error) => {
  console.error('Erro ao carregar campanhas:', error);
  this.erro.set(true);
  this.carregando.set(false);
}
    });
  }
}
